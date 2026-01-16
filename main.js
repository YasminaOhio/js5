let users = {};

for (let i = 1; i <= 10; i++) {
    let name = prompt("Введите имя пользователя " + i);
    let age = +prompt("Введите возраст пользователя " + i);

    console.log(
        "Пользователь " + i +
        ", имя: " + name +
        ", возраст: " + age
    );

    users[i] = {
        name: name,
        age: age
    };
}

console.log(users);