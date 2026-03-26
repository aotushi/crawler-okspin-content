(function () {
  $().ready(function () {
    showElScrollFn('posts_section', 0, true)
    let scrollY = document.documentElement.scrollTop || document.body.scrollTop
    $(window).scroll(() => {
      const currentY = document.documentElement.scrollTop || document.body.scrollTop
      const scrollDir = isScrollDown(currentY, scrollY) // true: 向下滑动 false: 向上滑动
      scrollY = currentY
      showElScrollFn('latest_section', 800, false)
    })
  })
})('')
