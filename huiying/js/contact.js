(function () {
  const emailReg = new RegExp("^[a-z0-9]+([._\\\\-]*[a-z0-9])*@([-a-zA-Z0-9]{2,})+((\\.[a-zA-Z0-9]{2,}){1,2})$")
  let isSend = false
  $().ready(function () {
    const btnEl = $('.form-btn')
    const formEls = ['name', 'company', 'email', 'country', 'message', 'condition']
    const formElsObj = {}
    initFormEls(formEls, formElsObj)
    registerFormChange(formEls, formElsObj)
    btnEl.off('click').on('click', () => {
      if (isSend) return
      formEls.forEach(v => {
        let val = $('#' + v).val().trim()
        if (v === 'condition') {
          val = $('#condition').prop('checked')
        }
        if (v === 'email' && val) {
          formElsObj[v].isNotValid = !emailReg.test(val)
          formElsObj[v].value = val
        }
        if (v === 'email' && !val) {
          formElsObj[v].isNotValid = undefined
        }
        if (val) {
          formElsObj[v].isEmpty = false
          formElsObj[v].value = val
        } else {
          formElsObj[v].isEmpty = true
          formElsObj[v].value = ''
        }
      })
      // console.log(formElsObj)
      Object.entries(formElsObj).forEach(v => {
        const [key, val] = v
        if (key === 'email' && val.isNotValid) {
          $('.' + key + '_notice').html('Your email format error!').show()
        }
        if (key === 'email' && !val.isNotValid) {
          $('.' + key + '_notice').html('Your email can\'t Empty!')
        }
        if (val.isEmpty) {
          $('.' + key + '_notice').show()
        } else {
          if (!val.isNotValid) {
            $('.' + key + '_notice').hide()
          }
        }
      })
      if (!Object.values(formElsObj).find(v => v.isEmpty) && formElsObj.email && !formElsObj.email.isNotValid) {
        const params = {
          fullName: formElsObj.name.value,
          companyName: formElsObj.company.value,
          email: formElsObj.email.value,
          country: formElsObj.country.value,
          message: formElsObj.message.value
        }
        // console.log('===/action/contact===', params)
        isSend = true
        
        // --- Task 3: Modified button to click un-responsive mode / remove external communication ---
        /*
        $.ajax({
          url: '/action/contact',
          type: 'GET',
          dataType: 'json',
          data: params,
          success: function (res) {
            clearFormVal(formEls, formElsObj)
            window.location.href = '/subSuccess.html'
            console.log('success')
            isSend = false
          },
          error: function (xhr, t, e) {
            console.log('failed')
            isSend = false
          }
        })
        */
        setTimeout(() => {
          clearFormVal(formEls, formElsObj);
          console.log('simulate success');
          window.location.href = '/subSuccess.html';
          isSend = false;
        }, 500);
        // -----------------------------------------------------------------------------------------
      }
    })
    showElScrollFn('contact_section', 0, true)
    // setFooterPosition()
    // window.onresize = function () {
    //   setFooterPosition()
    // }
  })
  // function setFooterPosition () {
  //   console.log(window.innerHeight, $('.footer').offset().top)
  //   if ((window.innerHeight + 0) > $('.footer').offset().top) {
  //     $('.footer').css({
  //       position: 'fixed',
  //       bottom: 0
  //     })
  //   }
  // }
  function registerFormChange (formEls, formElsObj) {
    formEls.forEach(v => {
      $('#' + v).on('input', () => {
        formElsObj[v].isEmpty = false
        $('.' + v + '_notice').hide()
      })
    })
  }
  function clearFormVal (formEls, formElsObj) {
    formEls.forEach(v => {
      if (v === 'condition') {
        $('#' + v).prop('checked', false)
      } else {
        $('#' + v).val('')
      }
    })
    initFormEls(formEls, formElsObj)
  }
  function initFormEls (formEls, formElsObj) {
    formEls.forEach(v => {
      formElsObj[v] = {
        isEmpty: true,
        value: ''
      }
    })
  }
})('')
