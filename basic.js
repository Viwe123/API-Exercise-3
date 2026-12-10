// TODO: Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books
const booksWithTitleAndGenre = [];

fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then(response => response.json())
  .then(data => {
    data.books.forEach(book => {
      booksWithTitleAndGenre.push({
        title: book.title,
        genre: book.genre
      });
    });

    console.log(booksWithTitleAndGenre);
  })
  .catch(error => console.error("Error fetching books:", error));
// TODO: Use map() to build an array of member full names
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then(response => response.json())
  .then(data => {
    const fullNames = data.members.map(
      member => `${member.firstName} ${member.lastName}`
    );

    console.log(fullNames);
  })
  .catch(error => console.error("Error fetching members:", error));
// TODO: Build an array of all the genres, with no duplicates
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then(response => response.json())
  .then(data => {
    const uniqueGenres = [...new Set(data.books.map(book => book.genre))];
    console.log(uniqueGenres);
  })
  .catch(error => console.error("Error fetching books:", error));

// TODO: Build an array of the books that are out of stock (available is 0)
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then(response => response.json())
  .then(data => {
    const outOfStockBooks = data.books.filter(book => book.available === 0);
    console.log(outOfStockBooks);
  })
  .catch(error => console.error("Error fetching books:", error));
// TODO: Build an array of overdue loans: not yet returned and due before today
const today = new Date().toISOString().slice(0, 10);

fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then(response => response.json())
  .then(data => {
    const overdueLoans = data.loans.filter(
      loan => !loan.returned && loan.due < today
    );

    console.log(overdueLoans);
  })
  .catch(error => console.error("Error fetching loans:", error));
// TODO: Combine the members and loans to build an array of { name, totalLoans } objects
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then(response => response.json())
  .then(data => {
    const memberLoanTotals = data.members.map(member => ({
      name: `${member.firstName} ${member.lastName}`,
      totalLoans: data.loans.filter(
        loan => loan.memberId === member.id
      ).length
    }));

    console.log(memberLoanTotals);
  })
  .catch(error => console.error("Error fetching data:", error));
// BONUS TODO: Use template literals to display one of your arrays as an HTML list on a webpage



  fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
    .then(response => response.json())
    .then(data => {
      const bookList = data.books
        .map(book => `<li>${book.title}</li>`)
        .join("");

      document.querySelector("#book-list").innerHTML = bookList;
    })
    .catch(error => console.error("Error fetching books:", error));
