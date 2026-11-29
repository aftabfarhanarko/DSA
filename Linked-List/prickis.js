// Linked List
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  // Linklist creat
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  isEmty() {
    return (this.size = 0);
  };


  add(data){
    const newNode = new Node(data);

    if(this.isEmty){
        this.head = newNode;
        this.tail = newNode
    }else{
        this.tail.next = newNode
        ;
        this.tail= newNode;
    }
    this.size ++
  };

  removeFirst(){
    if (this.isEmty()) {
        
    }
  }

}
