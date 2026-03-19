import Text "mo:core/Text";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";



actor {
  // Product type
  public type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    category : Category;
    image : Storage.ExternalBlob;
    stock : Nat;
    rating : Float;
  };

  // Product category
  public type Category = {
    #Electronics;
    #Clothing;
    #HomeKitchen;
    #Sports;
    #Books;
    #Beauty;
  };

  // Shopping cart item
  public type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  // Order type
  public type Order = {
    id : Nat;
    user : Principal;
    items : [CartItem];
    total : Nat;
    status : OrderStatus;
    timestamp : Nat;
    shippingAddress : Text;
  };

  // Order status
  public type OrderStatus = {
    #Pending;
    #Shipped;
    #Delivered;
  };

  // User profile type
  public type UserRole = AccessControl.UserRole;
  public type UserProfile = {
    name : Text;
    shippingAddress : Text;
    role : UserRole;
  };

  // State variables
  var nextProductId = 0;
  var nextOrderId = 0;
  let products = Map.empty<Nat, Product>();
  let userCarts = Map.empty<Principal, [CartItem]>();
  let orders = Map.empty<Principal, [Order]>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Component: blob storage (file uploads)
  include MixinStorage();
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Product management
  public shared ({ caller }) func addProduct(
    name : Text,
    description : Text,
    price : Nat,
    category : Category,
    image : Storage.ExternalBlob,
    stock : Nat,
    rating : Float,
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    let id = nextProductId;
    let product : Product = {
      id;
      name;
      description;
      price;
      category;
      image;
      stock;
      rating;
    };
    products.add(id, product);
    nextProductId += 1;
    id;
  };

  // Get product by ID
  public query ({ caller }) func getProduct(id : Nat) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  // Get all products
  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  // Filter products by category
  public query ({ caller }) func getProductsByCategory(category : Category) : async [Product] {
    products.values().toArray().filter(
      func(product) { product.category == category }
    );
  };

  // Cart management
  public shared ({ caller }) func addToCart(productId : Nat, quantity : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add to cart");
    };
    let cart = switch (userCarts.get(caller)) {
      case (null) { [] };
      case (?existingCart) { existingCart };
    };
    let newItem : CartItem = {
      productId;
      quantity;
    };
    userCarts.add(caller, cart.concat([newItem]));
  };

  // Get user's cart
  public query ({ caller }) func getCart() : async [CartItem] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view cart");
    };
    switch (userCarts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart };
    };
  };

  // Place order
  public shared ({ caller }) func placeOrder() : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can place orders");
    };
    let cart = switch (userCarts.get(caller)) {
      case (null) { Runtime.trap("Cart is empty") };
      case (?cart) {
        cart;
      };
    };
    let profile = switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User profile not found") };
      case (?profile) { profile };
    };
    let total = cart.foldLeft(
      0,
      func(acc, item) {
        acc + item.quantity // For now, just count quantity * 1 as price
      },
    );
    let order : Order = {
      id = nextOrderId;
      user = caller;
      items = cart;
      total;
      status = #Pending;
      timestamp = 0;
      shippingAddress = profile.shippingAddress;
    };
    let userOrders = switch (orders.get(caller)) {
      case (null) { [] };
      case (?existingOrders) { existingOrders };
    };
    orders.add(caller, userOrders.concat([order]));
    userCarts.remove(caller);
    nextOrderId += 1;
    order.id;
  };

  // Get user's orders
  public query ({ caller }) func getUserOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view orders");
    };
    switch (orders.get(caller)) {
      case (null) { [] };
      case (?userOrders) { userOrders };
    };
  };

  // Update order status
  public shared ({ caller }) func updateOrderStatus(user : Principal, orderId : Nat, status : OrderStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update order status");
    };
    let userOrders = switch (orders.get(user)) {
      case (null) { Runtime.trap("User not found") };
      case (?orders) { orders };
    };
    let updatedOrders = userOrders.map(
      func(order) {
        if (order.id == orderId) {
          { order with status };
        } else {
          order;
        };
      }
    );
    orders.add(user, updatedOrders);
  };

  // User profile management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };
};
