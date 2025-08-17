function withDefault <T>(value: T): T {
    if (value === ""){
        return "default" as T;
    }
    return value;
}
const defaultValue = withDefault<string>(""); 
const normalValue = withDefault<string>("Hello"); 