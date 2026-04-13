function changeScreen() {
    const s1 = document.getElementById('screen-1');
    const s2 = document.getElementById('screen-2');

    if (s1.classList.contains('active')) {
        s1.classList.remove('active');
        s2.classList.add('active');
    } else {
        s2.classList.remove('active');
        s1.classList.add('active');
    }
}