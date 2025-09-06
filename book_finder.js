const openLibraryBaseUrl = 'https://openlibrary.org/search';
const userTitleInput = document.getElementById('book_title');
const userAuthorInput = document.getElementById('author_name');
const userSearch = document.getElementById('subject_search');
const userGeneralQueryInput = document.getElementById('general_search');

let searchCount = 0  // lets user search again for the same data without returning the same input
const generalSearch = async () => {
    const generalQuery = '.json?q=';
    try {
        const response = await fetch(openLibraryBaseUrl + generalQuery + userGeneralQueryInput.value);
        if (!response.ok) {
            throw new Error('Invalid search content.');
        } else {
            const jsonResponse = await response.json();
            console.log(jsonResponse);

            // create newTitle element:
            const newTitle = document.createElement('h3');
            newTitle.className = 'info';
            document.body.appendChild(newTitle);
            newTitle.innerHTML = 'Title: <i>' + jsonResponse.docs[searchCount].title + '</i>';

            // create newAuthor element:
            const newAuthor = document.createElement('p');
            newAuthor.className = 'info';
            document.body.appendChild(newAuthor);
            newAuthor.innerHTML = 'Author: ' + jsonResponse.docs[searchCount].author_name;

            // create newPublicationYear element:
            const newPublicationYear = document.createElement('p');
            newPublicationYear.className = 'info';
            document.body.appendChild(newPublicationYear);
            newPublicationYear.innerHTML = 'Publication year: ' + jsonResponse.docs[searchCount].first_publish_year;

            // create book cover image:
            bookOlid = jsonResponse.docs[searchCount].cover_i;
            const bookImage = document.createElement('img');
            bookImage.className = 'image';
            bookImage.src = 'https://covers.openlibrary.org/b/id/' + bookOlid + '.jpg';
            document.body.append(bookImage);

            createBreakLine();
            searchCount += 1;
            return jsonResponse;
        }
    } catch(error) {
        console.log(error);
    }
}

let bookInfoCount = 0;
const getBookInfo = async () => {
    const bookTitleQuery = '.json?title=';
    try {
        const response = await fetch(openLibraryBaseUrl + bookTitleQuery + userTitleInput.value);
        if (!response.ok) {
            throw new Error('Invalid title.')
        } else {
            const jsonResponse = await response.json();
            console.log(jsonResponse);

            // create newTitle element:
            const newTitle = document.createElement('h3');
            newTitle.className = 'info';
            document.body.appendChild(newTitle);
            newTitle.innerHTML = 'Title: <i>' + jsonResponse.docs[bookInfoCount].title + '</i>';

            // create newAuthor element:
            const newAuthor = document.createElement('p');
            newAuthor.className = 'info';
            document.body.appendChild(newAuthor);
            newAuthor.innerHTML = 'Author: ' + jsonResponse.docs[bookInfoCount].author_name;

            // create newPublicationYear element:
            const newPublicationYear = document.createElement('p');
            newPublicationYear.className = 'info';
            document.body.appendChild(newPublicationYear);
            newPublicationYear.innerHTML = 'Publication year: ' + jsonResponse.docs[bookInfoCount].first_publish_year;

            // create book cover image:
            bookOlid = jsonResponse.docs[bookInfoCount].cover_i;
            const bookImage = document.createElement('img');
            bookImage.className = 'image';
            bookImage.src = 'https://covers.openlibrary.org/b/id/' + bookOlid + '.jpg';
            document.body.append(bookImage);

            createBreakLine();
            bookInfoCount += 1;
            return jsonResponse;
        }
    } catch(err) {
        console.log(err);
    }
}

const getAuthorInfo = async () => {
    const authorQuery = '/authors.json?q=';
    try {
        const response = await fetch(openLibraryBaseUrl + authorQuery + userAuthorInput.value);
        if (!response.ok) {
            throw new Error('Invalid author content.')
        } else {
            const jsonResponse = await response.json();
            console.log(jsonResponse);

            // create newAuthor element:
            const newAuthor = document.createElement('h3');
            newAuthor.className = 'info';
            document.body.append(newAuthor);
            newAuthor.innerHTML = 'Author: ' + userAuthorInput.value;

            // create birthYear element:
            const birthYear = document.createElement('p');
            birthYear.className = 'info';
            document.body.append(birthYear);
            birthYear.innerHTML = `Born: ${jsonResponse.docs[0].birth_date}`;

            // create deathDate element if author is dead:
            if (jsonResponse.docs[0].death_date) {
                const deathDate = document.createElement('p');
                deathDate.className = 'info';
                document.body.append(deathDate);
                deathDate.innerHTML = `Died: ${jsonResponse.docs[0].death_date}`;
            }

            // create topWork by author:
            const topWork = document.createElement('p');
            topWork.className = 'info';
            document.body.append(topWork);
            topWork.innerHTML = `Top work by this author: <i>${jsonResponse.docs[0].top_work}</i>`

            // create author image:
            authorOlid = jsonResponse.docs[0].key;
            const authorImage = document.createElement('img');
            authorImage.className = 'image';
            authorImage.src = 'https://covers.openlibrary.org/a/olid/' + authorOlid + '.jpg';
            document.body.append(authorImage);

            createBreakLine();
            return jsonResponse;
        }
    } catch(err) {
        console.log(err);
    }
}

let subjectCount = 0;
const getSearchData = async () => {
    const searchQuery = '.json?subject=';
    try {
        const response = await fetch(openLibraryBaseUrl + searchQuery + userSearch.value);
        if (!response.ok) {
            throw new Error('Invalid subject content.');
        } else {
            const jsonResponse = await response.json();
            console.log(jsonResponse);

            // create newSubject element:
            const newSubject = document.createElement('p');
            newSubject.className = 'info';
            document.body.append(newSubject);
            newSubject.innerHTML = `Your search for the subject ${userSearch.value} suggests the book <i>${jsonResponse.docs[subjectCount].title}</i> by the author ${jsonResponse.docs[subjectCount].author_name}.`;

            createBreakLine();
            subjectCount += 1;
            return jsonResponse;
        }
    } catch(err) {
        console.log(err);
    }
}

userGeneralQueryInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        event.preventDefault();
        generalSearch();
    }
})

userTitleInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        event.preventDefault();
        getBookInfo();
    }
});

userAuthorInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        event.preventDefault();
        getAuthorInfo();
    }
})

userSearch.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        event.preventDefault();
        getSearchData();
    }
})

const createBreakLine = () => {
    const breakLine = document.createElement('p');
    breakLine.className = 'info';
    document.body.append(breakLine);
    breakLine.innerHTML = '=======';
}

// write functions outside the search functions that will create new elements when serach functions are called, without altering the search count values