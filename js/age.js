const updateAge = () => {
    const ageElement = document.getElementById("age");
    if (!ageElement) return;

    const today = new Date();
    const birthYear = 2006;
    const birthMonth = 0; // styczen
    const birthDay = 4;

    let age = today.getFullYear() - birthYear;
    const hadBirthdayThisYear =
        today.getMonth() > birthMonth ||
        (today.getMonth() === birthMonth && today.getDate() >= birthDay);

    if (!hadBirthdayThisYear) {
        age--;
    }

    ageElement.textContent = age;
};

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateAge);
} else {
    updateAge();
}
