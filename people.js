const createName = require('./names');
const createHobbies = require('./hobbies');

function createPerson() {
  const fullName = createName('Nicodemo', 'Principe');
  const hobbies = createHobbies('musica', 'calcio', 'Harley');

  return {
    fullName,
    hobbies,
  };
}

module.exports = createPerson;
