function createObject<K extends string, V>(key: K, value: V): Record<K, V> {
    return { [key]: value } as Record<K, V>;
}
const obj = createObject('name', 'dungdz');
console.log(obj);