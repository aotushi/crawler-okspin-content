(function () {
  $().ready(function () {
    const isCloseSession = sessionStorage.getItem('huiying-cookies-card-close')
    const isCloseLocal = localStorage.getItem('huiying-cookies-card-close')
    if (isCloseSession || isCloseLocal) {
      $('.accept-card').css({ display: 'none' })
    } else {
      $('.accept-card').css({ display: 'block' })
    }
    $('.close-icon').on('click', () => {
      sessionStorage.setItem('huiying-cookies-card-close', 1)
      $('.accept-card').css({ display: 'none' })
    })
    $('.cookies-accept').on('click', () => {
      localStorage.setItem('huiying-cookies-card-close', 1)
      $('.accept-card').css({ display: 'none' })
    })
  })
})('')
