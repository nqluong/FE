interface Product{
    id: number;
    name: string;
    price: number;
}

class Book implements Product{
    author: string;
    constructor(public id: number, public name: string, public price: number, author: string){
        this.author = author;
    }

    getInfo(): string{
        return `ID: ${this.id} - Name: ${this.name} - Price: ${this.price} - Author: ${this.author}`;
    }
}

const arrs : Book[] = [new Book(1, "Lập trình TypeScript", 200000, "Nguyễn Văn A"),
                        new Book(2, "Lập trình JavaScript", 150000, "Trần Thị B"),
                        new Book(3, "Lập trình Python", 250000, "Lê Văn C")];
console.log(arrs);
arrs.forEach(book => console.log(book.getInfo()));