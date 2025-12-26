
const checkAges = (age) => {
  if(age === 0 || age > 125) {
    return 'Врешь, такого возраста нету!'
  } else if(age >=18) {
    return 'Проходите!'
  }
  
  return 'Вы слишком маленький'
};

console.log(checkAges(126))

const ages = [10, 12, 16, 18, 200];

for (const age of ages){
  console.log(`Ваш возраст ${age} : ${checkAges(age)}`)
}

