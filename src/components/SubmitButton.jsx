// Code SubmitButton Component Here

function SubmitButton (){
    function handleEnter() {
        console.log("Mouse Entering");
    }



    function handleLeave() {
        console.log("Mouse Exiting");
    }
    return(
        <button onMouseEnter={handleEnter} onMouseLeave={handleLeave}>Submit password</button>
    );
}

export default SubmitButton;

// uses onMouseEnter and onMouseLeave event props to detect hovering over and away from the button 