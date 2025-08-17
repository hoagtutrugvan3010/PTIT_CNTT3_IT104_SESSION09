function updateUser(user, updates) {
    user.name = updates.name;
    user.email = updates.email;
    return user;
}
var user = { id: 1, name: 'dungdz', email: 'dungdz@gmail.com', age: 30 };
var update = updateUser(user, { name: 'dungdz', email: 'dungdepzainhucho' });
console.log(update);
