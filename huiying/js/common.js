(function () {
  $().ready(function () {
    // 导航弹窗显示与隐藏
    $('.navItemBox-mobile').off('click').on('click', () => {
      $('html,body').css('overflow', 'hidden')
      $('.navPop').slideDown()
      $('.navItemBox-mobile').hide()
      $('.close-navItemBox-mobile').show()
    })
    $('.close-navItemBox-mobile').off('click').on('click', () => {
      $('html,body').css('overflow', 'auto')
      $('.navPop').slideUp()
      $('.navItemBox-mobile').show()
      $('.close-navItemBox-mobile').hide()
    })
  })
})('')
function isScrollDown (currentY, scrollY) {
  let ret = true
  if (currentY < scrollY) { // 向下滑动
  } else { // 向上滑动
    ret = false
  }
  return ret
}
function showElScrollFn (className, top, immediate = false) {
  const el = document.getElementsByClassName(className)[0]
  const elPosition = el.getBoundingClientRect()
  if (elPosition.top < top || immediate) {
    $(`.${className}`).animate({
      top: 0,
      opacity: 1
    }, {
      duration: 600,
      easing: 'easeInSine'
    })
  }
}
