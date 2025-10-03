var Book = /** @class */ (function () {
    function Book(id, name, price, author) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.author = author;
    }
    Book.prototype.getInfo = function () {
        return "ID: ".concat(this.id, " - Name: ").concat(this.name, " - Price: ").concat(this.price, " - Author: ").concat(this.author);
    };
    return Book;
}());
var arrs = [new Book(1, "Lập trình TypeScript", 200000, "Nguyễn Văn A"),
    new Book(2, "Lập trình JavaScript", 150000, "Trần Thị B"),
    new Book(3, "Lập trình Python", 250000, "Lê Văn C")];
console.log(arrs);
arrs.forEach(function (book) { return console.log(book.getInfo()); });
