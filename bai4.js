function withDefault(value) {
    if (value === "") {
        return "default";
    }
    return value;
}
var defaultValue = withDefault("");
var normalValue = withDefault("Hello");
