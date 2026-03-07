const boxes = document.querySelectorAll('.box');

boxes.forEach(box => {
  box.addEventListener('click', () => {
    box.classList.toggle('active');

  })
});

/*

boxes.forEach(box => {
  box.addEventListener('click', () => {
    boxes.forEach(item => {
      if (item !== box) {
        item.classList.remove('active');
      }
    })
    box.classList.toggle('active');
  })
})
*/