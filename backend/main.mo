import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  public type Request = {
    id : Nat;
    name : Text;
    email : Text;
    service : Text;
    message : Text;
    phoneNumber : Text;
  };

  let requests = List.empty<Request>();
  var nextId = 0;

  public shared ({ caller }) func submitRequest(name : Text, email : Text, service : Text, message : Text, phoneNumber : Text) : async () {
    let newRequest : Request = {
      id = nextId;
      name;
      email;
      service;
      message;
      phoneNumber;
    };
    requests.add(newRequest);
    nextId += 1;
  };

  public query ({ caller }) func getRequests() : async [Request] {
    requests.toArray();
  };

  public shared ({ caller }) func deleteRequest(id : Nat) : async () {
    let originalSize = requests.size();
    let filteredRequests = requests.filter(func(request) { request.id != id });
    if (filteredRequests.size() == originalSize) {
      Runtime.trap("No request found with id " # id.toText());
    };
    requests.clear();
    requests.addAll(filteredRequests.values());
  };

  public shared ({ caller }) func clearAllRequests() : async () {
    requests.clear();
  };
};
