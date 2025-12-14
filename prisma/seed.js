const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const authorsData = [
    { name: 'J.K. Rowling', bio: 'British author.', birthDate: new Date('1965-07-31') },
    { name: 'George R.R. Martin', bio: 'American novelist.', birthDate: new Date('1948-09-20') },
    { name: 'J.R.R. Tolkien', bio: 'English writer.', birthDate: new Date('1892-01-03') },
    { name: 'Stephen King', bio: 'King of Horror.', birthDate: new Date('1947-09-21') },
    { name: 'Agatha Christie', bio: 'Detective novelist.', birthDate: new Date('1890-09-15') },
];

const booksData = [
    { title: 'Harry Potter 1', description: 'Wizard boy.', publishDate: new Date('1997-06-26') },
    { title: 'Harry Potter 2', description: 'Wizard boy again.', publishDate: new Date('1998-07-02') },
    { title: 'Game of Thrones', description: 'Winter is coming.', publishDate: new Date('1996-08-01') },
    { title: 'Clash of Kings', description: 'War of five kings.', publishDate: new Date('1998-11-16') },
    { title: 'The Hobbit', description: 'Bilbo Baggins.', publishDate: new Date('1937-09-21') },
    { title: 'Lord of the Rings 1', description: 'The Ring.', publishDate: new Date('1954-07-29') },
    { title: 'It', description: 'Clown.', publishDate: new Date('1986-09-15') },
    { title: 'The Shining', description: 'Hotel.', publishDate: new Date('1977-01-28') },
    { title: 'Murder on the Orient Express', description: 'Train murder.', publishDate: new Date('1934-01-01') },
    { title: 'And Then There Were None', description: 'Island mystery.', publishDate: new Date('1939-11-06') },
    { title: 'Harry Potter 3', description: 'Prisoner.', publishDate: new Date('1999-07-08') },
    { title: 'Harry Potter 4', description: 'Goblet.', publishDate: new Date('2000-07-08') },
    { title: 'Harry Potter 5', description: 'Phoenix.', publishDate: new Date('2003-06-21') },
    { title: 'Harry Potter 6', description: 'Prince.', publishDate: new Date('2005-07-16') },
    { title: 'Harry Potter 7', description: 'Hallows.', publishDate: new Date('2007-07-21') },
    { title: 'Storm of Swords', description: 'Red Wedding.', publishDate: new Date('2000-08-08') },
    { title: 'Feast for Crows', description: 'Aftermath.', publishDate: new Date('2005-10-17') },
    { title: 'Dance with Dragons', description: 'Dragons return.', publishDate: new Date('2011-07-12') },
    { title: 'Lord of the Rings 2', description: 'Two Towers.', publishDate: new Date('1954-11-11') },
    { title: 'Lord of the Rings 3', description: 'Return of the King.', publishDate: new Date('1955-10-20') },
];

async function main() {
    console.log('Start seeding...');

    // Create Authors
    for (const author of authorsData) {
        await prisma.author.create({
            data: author,
        });
    }

    const allAuthors = await prisma.author.findMany();

    // Create Books and assign to random authors
    for (const book of booksData) {
        const randomAuthor = allAuthors[Math.floor(Math.random() * allAuthors.length)];
        await prisma.book.create({
            data: {
                ...book,
                authorId: randomAuthor.id,
            },
        });
    }

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
