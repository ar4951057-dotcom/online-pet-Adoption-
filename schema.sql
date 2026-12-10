CREATE DATABASE IF NOT EXISTS pet_adoption CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pet_adoption;

CREATE TABLE IF NOT EXISTS users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  phone VARCHAR(30),
  password_hash VARCHAR(100) NOT NULL,
  role ENUM('USER','ADMIN') NOT NULL DEFAULT 'USER',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pets (
  pet_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  species VARCHAR(30) NOT NULL,
  breed VARCHAR(100) NOT NULL,
  age_years DECIMAL(4,1) NOT NULL,
  gender VARCHAR(20) NOT NULL,
  size VARCHAR(20) NOT NULL,
  location VARCHAR(100) NOT NULL,
  description TEXT,
  status ENUM('AVAILABLE','PENDING','ADOPTED') NOT NULL DEFAULT 'AVAILABLE',
  vaccinated BOOLEAN NOT NULL DEFAULT FALSE,
  neutered BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS adoption_requests (
  request_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  pet_id INT NOT NULL,
  housing_type VARCHAR(60) NOT NULL,
  address VARCHAR(500) NOT NULL,
  other_pets VARCHAR(500),
  experience TEXT,
  status ENUM('PENDING','APPROVED','REJECTED') NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_request_user FOREIGN KEY(user_id) REFERENCES users(user_id),
  CONSTRAINT fk_request_pet FOREIGN KEY(pet_id) REFERENCES pets(pet_id)
);

INSERT INTO pets(name,species,breed,age_years,gender,size,location,description,status,vaccinated,neutered)
SELECT 'Biscuit','dog','Golden Retriever Mix',2,'Male','Large','Bengaluru','Friendly dog who enjoys walks and playing fetch.','AVAILABLE',TRUE,TRUE
WHERE NOT EXISTS (SELECT 1 FROM pets WHERE name='Biscuit');
INSERT INTO pets(name,species,breed,age_years,gender,size,location,description,status,vaccinated,neutered)
SELECT 'Luna','cat','Domestic Shorthair',1,'Female','Small','Mumbai','Curious and affectionate indoor cat.','AVAILABLE',TRUE,TRUE
WHERE NOT EXISTS (SELECT 1 FROM pets WHERE name='Luna');
INSERT INTO pets(name,species,breed,age_years,gender,size,location,description,status,vaccinated,neutered)
SELECT 'Mochi','rabbit','Holland Lop',1,'Female','Small','Bengaluru','Gentle rabbit who enjoys a calm indoor space.','AVAILABLE',TRUE,FALSE
WHERE NOT EXISTS (SELECT 1 FROM pets WHERE name='Mochi');
INSERT INTO pets(name,species,breed,age_years,gender,size,location,description,status,vaccinated,neutered)
SELECT 'Rocky','dog','Indian Pariah Dog',4,'Male','Medium','Delhi','Loyal and calm dog who gets along with other dogs.','AVAILABLE',TRUE,TRUE
WHERE NOT EXISTS (SELECT 1 FROM pets WHERE name='Rocky');
