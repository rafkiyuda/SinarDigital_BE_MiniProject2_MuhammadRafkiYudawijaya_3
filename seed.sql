-- Insert Authors
INSERT INTO "Author" ("name", "bio", "birthDate", "updatedAt") VALUES
('J.K. Rowling', 'British author.', '1965-07-31', NOW()),
('George R.R. Martin', 'American novelist.', '1948-09-20', NOW()),
('J.R.R. Tolkien', 'English writer.', '1892-01-03', NOW()),
('Stephen King', 'King of Horror.', '1947-09-21', NOW()),
('Agatha Christie', 'Detective novelist.', '1890-09-15', NOW());

-- Insert Books (assuming IDs 1-5 for authors above)
INSERT INTO "Book" ("title", "description", "publishDate", "authorId", "updatedAt") VALUES
('Harry Potter 1', 'Wizard boy.', '1997-06-26', 1, NOW()),
('Harry Potter 2', 'Wizard boy again.', '1998-07-02', 1, NOW()),
('Harry Potter 3', 'Prisoner.', '1999-07-08', 1, NOW()),
('Harry Potter 4', 'Goblet.', '2000-07-08', 1, NOW()),
('Harry Potter 5', 'Phoenix.', '2003-06-21', 1, NOW()),
('Harry Potter 6', 'Prince.', '2005-07-16', 1, NOW()),
('Harry Potter 7', 'Hallows.', '2007-07-21', 1, NOW()),
('Game of Thrones', 'Winter is coming.', '1996-08-01', 2, NOW()),
('Clash of Kings', 'War of five kings.', '1998-11-16', 2, NOW()),
('Storm of Swords', 'Red Wedding.', '2000-08-08', 2, NOW()),
('Feast for Crows', 'Aftermath.', '2005-10-17', 2, NOW()),
('Dance with Dragons', 'Dragons return.', '2011-07-12', 2, NOW()),
('The Hobbit', 'Bilbo Baggins.', '1937-09-21', 3, NOW()),
('Lord of the Rings 1', 'The Ring.', '1954-07-29', 3, NOW()),
('Lord of the Rings 2', 'Two Towers.', '1954-11-11', 3, NOW()),
('Lord of the Rings 3', 'Return of the King.', '1955-10-20', 3, NOW()),
('It', 'Clown.', '1986-09-15', 4, NOW()),
('The Shining', 'Hotel.', '1977-01-28', 4, NOW()),
('Murder on the Orient Express', 'Train murder.', '1934-01-01', 5, NOW()),
('And Then There Were None', 'Island mystery.', '1939-11-06', 5, NOW());
