class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

function printList(head) {
  let current = head;
  let result = [];

  while (current) {
    result.push(current.data);
    current = current.next;
  }
  console.log(result.join(" ") + " -> null");
}

function insertAtHead(head, data) {
  const newNode = new Node(data);
  newNode.next = head;
  return newNode;
}

function insertAtTail(head, data) {
  const newNode = new Node(data);
  if (!head) return newNode;
  let current = head;
  while (current.next) {
    current = current.next;
  }
  current.next = newNode;
  return head;
}

function deleteNode(head, target) {
  if (!head) return null;
  if (head.data === target) return head.next;

  let current = head;
  while (current.next && current.next.data !== target) {
    current = current.next;
  }
  if (current.next) {
    current.next = current.next.next;
  }
  return head;
}

function search(head, target) {
  let current = head;
  let index = 0;

  while (current) {
    if (current.data === target) {
      return `Found ${target} at index ${index}`;
    }

    current = current.next;
    index++;
  }
  return `${target} Not Found`;
}

function reverseList(head) {
  let prev = null;
  let current = head;

  while (current) {
    let nextTemp = current.next;
    current.next = prev;
    prev = current;
    current = nextTemp;
  }

  return prev;
}

function findMiddle(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow ? slow.data : null;
}

function hasCycle(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      return true;
    }
  }

  return false;
}

function mergeTwoLists(list1, list2) {
  const dummy = new Node(0);
  let tail = dummy;

  while (list1 && list2) {
    if (list1.data < list2.data) {
      tail.next = list1;
      list1 = list1.next;
    } else {
      tail.next = list2;
      list2 = list2.next;
    }
    tail = tail.next;
  }

  tail.next = list1 || list2;
  return dummy.next;
}

function removeNthFromEnd(head, n) {
  const dummy = new Node(0);
  dummy.next = head;
  let fast = dummy;
  let slow = dummy;

  for (let i = 0; i <= n; i++) {
    if (!fast) return head;
    fast = fast.next;
  }

  while (fast) {
    fast = fast.next;
    slow = slow.next;
  }

  slow.next = slow.next.next;
  return dummy.next;
}

function getIntersectionNode(headA, headB) {
  if (!headA || headB) return null;

  let pA = headA;
  let pb = headB;

  while (pA !== pb) {
    pA = pA ? pA.next : headB;
    pb = pb ? pb.next : headA;
  }

  return pA;
}

console.log(" Insertion ");
let head = null;
head = insertAtTail(head, 20);
head = insertAtTail(head, 30);
head = insertAtTail(head, 40);
head = insertAtHead(head, 10);
printList(head); 

console.log("\n Deletion");
head = deleteNode(head, 30);
printList(head);

console.log("\n Searching");
console.log(search(head, 20));
console.log(search(head, 99));

console.log("\n Reverse");
head = reverseList(head);
printList(head); 

console.log("\nMiddle Node");
console.log("Middle Node:", findMiddle(head));

console.log("\nFloyd's Cycle Detection");
console.log("Has Cycle (Normal):", hasCycle(head)); 

let cycleHead = new Node(1);
cycleHead.next = new Node(2);
cycleHead.next.next = cycleHead;
console.log("Has Cycle (Looped):", hasCycle(cycleHead));

console.log("\n Merge Two Sorted Lists");
let l1 = new Node(1);
l1.next = new Node(3);
l1.next.next = new Node(5);

let l2 = new Node(2);
l2.next = new Node(4);
l2.next.next = new Node(6);

let merged = mergeTwoLists(l1, l2);
printList(merged); 

console.log("\n Remove Nth Node from End ");
merged = removeNthFromEnd(merged, 2); 

console.log("\n Find Intersection ");

let common = new Node(8);
common.next = new Node(9);


let listA = new Node(1);
listA.next = new Node(2);
listA.next.next = common;


let listB = new Node(5);
listB.next = common;

let intersection = getIntersectionNode(listA, listB);
console.log("Intersection Node:", intersection ? intersection.data : "None"); 