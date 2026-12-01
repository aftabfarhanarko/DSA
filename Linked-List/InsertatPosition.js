
class Node {
    constructor(data){
        this.data = data;
        this.next = null
    
    }
}

function insertPosition(head , data , index) {

    const newNode = new Node(data);
    if(index === 0){
     newNode.next = head;
     return newNode;
    };

    let current = head;
    for (let i = 0 ;  i < index ; i++){
        current = current.next;
    };
    if(!current) return head;
    newNode.next = current.next;
    current.next = newNode;

    return head
}


function printList(head) {
     let current = head;

     while (current) {
        console.log(current.data);

        current = current.next
        
     }
}

let head = new Node(10);
head.next = new Node(20);
head.next.next = new Node(30);
head.next.next.next = new Node(40);

console.log("Before Insertion:");
printList(head);
head = insertPosition(head, 25, 2);


console.log("After Insertion:");
printList(head);