(function () {
  let bannerIsScrolling = 0
  let banner1Complete = false
  $().ready(function () {
    let clientW = document.body.clientWidth
    // console.log('===clientW===', clientW)
    const clientH = document.body.clientHeight
    // 图标跟随鼠标移动
    arrowMoveByMouse(clientW)
    // 跑马灯
    // let timer = getMarqueeData(clientW)
    // swiper 图片填充
    swiperFillImg(clientW)
    // 屏幕滚动
    screenScroll(clientW, clientH)
    // 窗口尺寸变动
    $(window).resize(function() {
      clientW = document.body.clientWidth
      // clearInterval(timer)
      // timer = getMarqueeData(clientW)
    })
  })
  const arrowMoveByMouse = (clientW) => {
    if (clientW < 1140) return
    let baEl = document.getElementById('banner1_arrow')
    window.addEventListener("mousemove", function (evt) {
      const ex = evt.x - baEl.offsetLeft - baEl.clientWidth / 2
      const ey = evt.y - baEl.offsetTop - baEl.clientHeight / 2
      let deg = 360 * Math.atan(ey / ex) / (2 * Math.PI)
      if (ex < 0) {
        deg += 180
      }
      baEl.style.transform = "rotate(" + (deg + 90) + "deg)"
    })
  }
  const screenScroll = (clientW, clientH) => {
    const scrollEl = clientW >= 1140 ? 'body' : window
    let scrollY = document.documentElement.scrollTop || document.body.scrollTop
    const navHeight = $('nav').height()
    const scrollHeight = window.innerHeight // * 2 * 0.1
    $(scrollEl).scroll(() => {
      const currentY = document.documentElement.scrollTop || document.body.scrollTop
      const scrollDir = isScrollDown(currentY, scrollY) // true: 向下滑动 false: 向上滑动
      scrollY = currentY
      // if (clientW >= 1140) {
      //   firstScreenFn({
      //     currentY: currentY,
      //     navHeight: navHeight,
      //     scrollHeight: scrollHeight,
      //     scrollDir: scrollDir
      //   })
      // }
      // leftAndRightScrollFn(scrollDir, {
      //   outerClassName: 'diversified',
      //   leftToRightClassName: 'brand_leftToRight',
      //   rightToLeftClassName: 'brand_rightToLeft',
      //   moveStep: 20,
      //   upTop: 300,
      //   downTop: 500,
      //   stopDistance: 100
      // })
      showElScrollFn('privacy_section', 800)
      showElScrollFn('quicker_section', 800)
      showElScrollFn('integrate_section', 800)
      showElScrollFn('posts_section', 800)
      leftAndRightScrollFn(scrollDir, {
        outerClassName: 'partner',
        leftToRightClassName: 'partner_leftToRight',
        rightToLeftClassName: 'partner_rightToLeft',
        moveStep: 4,
        upTop: 400,
        downTop: 500,
        stopDistance: 100
      })
      leftAndRightScrollFn(scrollDir, {
        outerClassName: 'monetization',
        leftToRightClassName: 'monetization_rightToLeft',
        rightToLeftClassName: 'monetization_leftToRight',
        moveStep: 4,
        upTop: 400,
        downTop: 500,
        stopDistance: 80
      })
    })
  }
  function firstScreenFn (options) {
    const {currentY, scrollHeight, navHeight, scrollDir} = options
    // console.log('===bannerIsScrolling===', bannerIsScrolling)
    if (!scrollDir && bannerIsScrolling === 0) {
      bannerIsScrolling = 1
      $('body').css("overflow-y", "hidden")
      $('body').animate({scrollTop: scrollHeight - navHeight}, {
        duration: 1000,
        easing: 'easeOutExpo',
        complete: () => {
          $('body').stop()
          setTimeout(() => {
            $('body').css("overflow-y","auto")
            bannerIsScrolling = 2
          }, 200)
        }
      })
    }
    if (scrollDir && bannerIsScrolling === 2) {
      bannerIsScrolling = 1
      $('body').css("overflow-y", "hidden")
      $('body').animate({scrollTop: 0}, {
        duration: 1000,
        easing: 'easeOutExpo',
        complete: () => {
          $('body').stop()
          setTimeout(() => {
            $('body').css("overflow-y","auto")
            bannerIsScrolling = 0
          }, 200)
        }
      })
    }
    if (!scrollDir && bannerIsScrolling === 2) {
      bannerIsScrolling = 3
      $('body').css("overflow-y", "hidden")
      $('body').animate({scrollTop: 2 * (scrollHeight - navHeight) + 2}, {
        duration: 1000,
        easing: 'easeOutExpo',
        complete: () => {
          $('body').stop()
          setTimeout(() => {
            $('body').css("overflow-y","auto")
            bannerIsScrolling = 4
          }, 200)
        }
      })
    }
    if (scrollDir && bannerIsScrolling === 4 && currentY < 2 * scrollHeight) {
      bannerIsScrolling = 3
      $('body').css("overflow-y", "hidden")
      $('body').animate({scrollTop: scrollHeight - navHeight}, {
        duration: 1000,
        easing: 'easeOutExpo',
        complete: () => {
          $('body').stop()
          setTimeout(() => {
            $('body').css("overflow-y","auto")
            bannerIsScrolling = 2
          }, 200)
        }
      })
    }
  }
  function leftAndRightScrollFn (scrollDir, options) {
    const { outerClassName, leftToRightClassName, rightToLeftClassName, moveStep, upTop, downTop, stopDistance } = options
    const el = document.getElementsByClassName(outerClassName)[0]
    const elH = el.clientHeight
    const elPosition = el.getBoundingClientRect()
    const leftLocal = parseInt($(`.${leftToRightClassName}`).css('left'))
    const rightLocal = parseInt($(`.${rightToLeftClassName}`).css('right'))
    if (elPosition.top > -elH && elPosition.top < upTop && !scrollDir) {
      if (leftLocal > 0) {
        $(`.${leftToRightClassName}`).css('left', leftLocal - moveStep)
      }
      if (rightLocal > 0) {
        $(`.${rightToLeftClassName}`).css('right', rightLocal - moveStep)
      }
    }
    if (elPosition.top > -elH && elPosition.top < downTop && scrollDir) {
      if (leftLocal < stopDistance) {
        $(`.${leftToRightClassName}`).css('left', leftLocal + moveStep)
      }
      if (rightLocal < stopDistance) {
        $(`.${rightToLeftClassName}`).css('right', rightLocal + moveStep)
      }
    }
  }

  const swiperFillImg = (clientW) => {
    const moImgs1 = `<span class="img-0 img-none"><img src="/huiying/img/home/swiper-img/mo/1/1-0.webp" /></span>
                     <span class="img-1 img-show"><img src="/huiying/img/home/swiper-img/mo/1/1-1.png" /></span>
                     <span class="img-2 img-none"><img src="/huiying/img/home/swiper-img/mo/1/1-2.png" /></span>`
    const moImgs2 = `<span class="img-0 img-none"><img src="/huiying/img/home/swiper-img/mo/2/2-0.webp" /></span>
                     <span class="img-1 img-show"><img src="/huiying/img/home/swiper-img/mo/2/2-1.png" /></span>
                     <span class="img-2 img-none"><img src="/huiying/img/home/swiper-img/mo/2/2-2.png" /></span>`
    const moImgs3 = `<span class="img-0 img-none"><img src="/huiying/img/home/swiper-img/mo/3/3-0.webp" /></span>
                     <span class="img-1 img-show"><img src="/huiying/img/home/swiper-img/mo/3/3-1.png" /></span>
                     <span class="img-2 img-none"><img src="/huiying/img/home/swiper-img/mo/3/3-2.png" /></span>`
    const moImgs4 = `<span class="img-1 img-show"><img src="/huiying/img/home/swiper-img/mo/4/4-1.png" /></span>
                     <span class="img-2 img-none"><img src="/huiying/img/home/swiper-img/mo/4/4-2.png" /></span>`
    const moImgs5 = `<span class="img-1 img-show"><img src="/huiying/img/home/swiper-img/mo/5/5-1.png" /></span>
                     <span class="img-2 img-none"><img src="/huiying/img/home/swiper-img/mo/5/5-2.png" /></span>`
    const moImgs6 = `<span class="img-1 img-show"><img src="/huiying/img/home/swiper-img/mo/6/6-1.png" /></span>
                     <span class="img-2 img-none"><img src="/huiying/img/home/swiper-img/mo/6/6-2.png" /></span>`
    // const moImgs7 = `<span class="img-1 img-show"><img src="/huiying/img/home/swiper-img/mo/04/4-1.png" /></span>
    //                  <span class="img-2 img-none"><img src="/huiying/img/home/swiper-img/mo/04/4-2.png" /></span>`
    // const moImgs4 = `<span class="img-1 img-show"><img src="/huiying/img/home/swiper-img/mo/04/4-1.png" /></span>
    //                  <span class="img-2 img-none"><img src="/huiying/img/home/swiper-img/mo/04/4-2.png" /></span>`
    // const moImgs5 = `<span class="img-1 img-show"><img src="/huiying/img/home/swiper-img/mo/05/5-1.png" /></span>
    //                  <span class="img-2 img-none"><img src="/huiying/img/home/swiper-img/mo/05/5-2.png" /></span>`
    // const moImgs6 = `<span class="img-1 img-show"><img src="/huiying/img/home/swiper-img/mo/06/6-1.png" /></span>
    //                  <span class="img-2 img-none"><img src="/huiying/img/home/swiper-img/mo/06/6-2.png" /></span>`
    // const moImgs7 = `<span class="img-1 img-show"><img src="/huiying/img/home/swiper-img/mo/07/7-1.png" /></span>
    //                  <span class="img-2 img-none"><img src="/huiying/img/home/swiper-img/mo/07/7-2.png" /></span>`
    $('.img-box-1').html(moImgs1)
    $('.img-box-2').html(moImgs2)
    $('.img-box-3').html(moImgs3)
    $('.img-box-4').html(moImgs4)
    $('.img-box-5').html(moImgs5)
    $('.img-box-6').html(moImgs6)
    // $('.img-box-7').html(moImgs7)
  }
  const getMarqueeData = (clientW) => {
    let oldMarqueeData = 0
    /* Task 3 Disabled:
    $.ajax({
      url: '/action/onlineusers',
      type: 'GET',
      success: function (res) {
        if (res.code === 200) {
          marqueeFn1(clientW, res.data + '')
          oldMarqueeData = res.data
        }
      }
    })
    return setInterval(() => {
      $.ajax({
        url: '/action/onlineusers',
        type: 'GET',
        success: function (res) {
          if (res.code === 200) {
            // 防止数字增加一位
            if (res.data.toString().length === oldMarqueeData.toString().length) {
              marqueeFn2(clientW, res.data + '', getMqDiffNum(oldMarqueeData.toString(), res.data.toString()))
            } else {
              marqueeFn1(clientW, res.data + '')
            }
            oldMarqueeData = res.data
          }
        }
      })
    }, 10000)
    */
    return null;
  }
  // 新旧数据数字相同时，获取哪一位数字发生了变动
  const getMqDiffNum = (oldNums, newNums) => {
    let ret = -1
    for (let i = 0; i < oldNums.length; i++) {
      if (oldNums[i] !== newNums[i]) {
        ret = i
        break
      }
    }
    return ret
  }
  const marqueeFn2 = (clientW, figure, diffNum) => {
    if (diffNum < 0) return
    const baseH = clientW < 1140 ? 54 : 84
    const figures = figure.split('')
    // 差值数字归0
    for (let i = diffNum; i < figure.length; i++) {
      const cls = '.mar-' + i + ' .player_num_itemBox'
      $(cls).css({ top: '0px' })
    }
    // 差值填充 + 动画
    for (let i = diffNum; i < figure.length; i++) {
      const cls = '.mar-' + i + ' .player_num_itemBox'
      $(cls).animate({top: ('-' + baseH * Number(figures[i]) + 'px')}, {
        duration: 2000,
        easing: 'easeOutQuart'
      })
    }
  }
  // 数字跑马灯
  const marqueeFn1 = (clientW, figure) => {
    // console.log('===屏幕宽度===', document.body.clientWidth)
    if (Number(figure) < 1) return
    const baseH = clientW < 1140 ? 54 : 84
    // const figure = '19874875'
    const figures = figure.split('')
    // 模板
    let playerItemTem = ''
    let marTem = ''
    for (let i = 0; i < figures.length; i++) {
      if (i === 1 || i === 4) {
        playerItemTem += `<span class="${'player_item mar-' + i}" style="margin-right: 24px;"><span class="player_num_itemBox"></span></span>`
      } else {
        playerItemTem += `<span class="${'player_item mar-' + i}"><span class="player_num_itemBox"></span></span>`
      }
    }
    playerItemTem += '<span class="player_text_pc">Players</span>'
    for (let i = 0; i <= 9; i++) {
      marTem += `<span class="player_num_item">${i}</span>`
    }
    // 预填充
    $('.playerBox').html(playerItemTem)
    for (let i = 0; i < figures.length; i++) {
      const cls = '.mar-' + i + ' > .player_num_itemBox'
      $(cls).html(marTem)
    }
    // 数字装填 + 动画
    figures.forEach((v, i) => {
      const cls = '.mar-' + i + ' .player_num_itemBox'
      $(cls).animate({top: ('-' + baseH * Number(v) + 'px')}, {
        duration: 2000,
        easing: 'easeOutQuart'
      })
    })
  }
  function Timeout(fn, interval) {
    let id = setTimeout(fn, interval);
    this.cleared = false;
    this.clear = function () {
      this.cleared = true;
      clearTimeout(id)
    }
  }
})('')
