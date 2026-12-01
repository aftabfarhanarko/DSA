// addelement.js

class Stack{
    constructor(){
    this.item = [];
    this.count = 0
    };

    // push stack item

    push(element){
        this.item[this.count] = element;
        this.count += 1
        console.log(`${element} added to ${this.count}`);
        return this.count - 1;
    }

    // Pop in  stack

    pop(){
        if(this.count == 0) return undefined;
        let deleteItem = this.item[this.count - 1 ];
        this.count -= 1;
        console.log(`${deleteItem} Removed `);
       return deleteItem;
    };

    print(){
        let str = ''
        for(let i =0 ; i < this.count ; i++){
            str += this.item[i] + ' '
        }

        return str
        
    }
}


const stack = new Stack();

stack.push(10);

stack.push(30);
stack.push(40);

stack.pop()

stack.pop()


console.log(`Stack Total Item ${stack.print()}  `);