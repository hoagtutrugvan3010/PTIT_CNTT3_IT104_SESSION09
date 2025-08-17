function updateUser (user: { id: number; name: string; email: string; age?: number }, updates: { name: string; email: string }) {
    user.name = updates.name;
    user.email = updates.email;
    return user;
}
const user = { id: 1, name: 'dungdz', email: 'dungdz@gmail.com', age: 30 };
const update = updateUser(user, { name: 'dungdz', email: 'dungdepzainhucho'});
console.log(update);