// Code PasswordInput Component Here

function PasswordInput (){
    function handleChange() {
        console.log("Entering password...");
    }
    return (
        <input type="password" onChange={handleChange} />
    );
}

export default PasswordInput;
// Event prop uses onChange to trigger when the input value changes.
//note that handle change has been passed without parentheses so it only runs on the event rather than inmmediatley on render 
