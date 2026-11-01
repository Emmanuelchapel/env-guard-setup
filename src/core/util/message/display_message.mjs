const display_message = ({ title, details, actions}) => {
    console.log(title);

    console.log("\nDetails:");
    details.forEach(detail => {
        console.log(` ✓ ${detail.message}`);
    });

    console.log("\nAction:");
    actions.forEach(action => {
        console.log(`→ ${action}`);
    });
}

export default display_message