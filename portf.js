function sendMail() {

    var params = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    const serviceID = "service_d6uozke";
    const templateID = "template_rfarrce";

    emailjs.send(serviceID, templateID, params)

    .then(function(res) {

        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("message").value = "";

        console.log(res);

        alert("Your message sent successfully!");

    })

    .catch(function(err) {
        console.log(err);
        alert("Failed to send message");
    });
}