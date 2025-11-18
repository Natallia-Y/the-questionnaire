const form = document.querySelector(".form");
const successNotification = document.querySelector("#success-message");
const errorNotification = document.querySelector("#error-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (successNotification) {
    successNotification.classList.add("hidden");
  }
  if (errorNotification) {
    errorNotification.classList.add("hidden");
  }

  const nameUser = document.querySelector("#name").value;
  const secondNameUser = document.querySelector("#secondName").value;
  const emailUser = document.querySelector("#email").value;
  const phoneUser = document.querySelector("#phone").value;
  const agreeUser = document.querySelector("#agree").checked;

  fetch(`https://polinashneider.space/user`, {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'Authorization': 'Bearer: Natallia-Y'
    },
    body: JSON.stringify({
      "name": nameUser,
      "secondName": secondNameUser,
      "phone": phoneUser,
      "email": emailUser,
      "agree": agreeUser
    }),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Ошибка сервера: ' + response.statusText);
      }
      return response.json();
    })
    .then((data) => {
      console.log(data);
      if (successNotification) {
        successNotification.classList.remove("hidden");
      }
      form.reset();
    })
    .catch((error) => {
      console.log(error);
      if (errorNotification) {
        errorNotification.classList.remove("hidden");
      }
    });
});

