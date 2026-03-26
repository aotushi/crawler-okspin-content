$('.enForm').submit(function () {
  let submitted = false;

  if (submitted) {
    return
  }
  submitted = true
  $("#btnSub").attr("disabled", "true");
  var params = {}, form = $(this), parr = form.serializeArray();
  for (var i in parr) {
    params[parr[i].name] = parr[i].value.trim()
  };
  params.social_media = ~~params.social_media
  console.log(typeof params.social_media);
  var reg = new RegExp("^[a-z0-9]+([._\\\\-]*[a-z0-9])*@([-a-zA-Z0-9]{2,})+((\\.[a-zA-Z0-9]{2,}){1,2})$"); //正则表达式
  params.lang = 'en'
  if (!params.full_name) {
    $('#fullName')[0].style.display = 'block';
    $("#btnSub").removeAttr("disabled");
    flag = false
    submitted = false
    return flag
  }
  if (!params.email) {
    $("#btnSub").removeAttr("disabled");
    $('#emailText')[0].style.display = 'block';
    flag = false
    submitted = false
    return flag
  } else if (!reg.test(params.email)) { //正则验证不通过，格式不对
    $("#btnSub").removeAttr("disabled");
    $('#emailText')[0].style.display = 'block';
    flag = false
    submitted = false
    return flag
  }
  if (!params.company_name) {
    $("#btnSub").removeAttr("disabled");
    $('#company')[0].style.display = 'block';
    flag = false
    submitted = false
    return flag
  }
  if (!params.social_account) {
    $("#btnSub").removeAttr("disabled");
    $('#accountText')[0].style.display = 'block';
    flag = false
    submitted = false
    return flag
  }
  
  // MOCK AJAX REQUEST
  setTimeout(function() {
    var res = { code: 0, message: "Success", url: "/subSuccess.html" };
    if (res.code === 0) {
      var $successMessage = $('<div class="quform-success-message"/>').html(res.message).hide().insertBefore('.quform-elements').fadeIn('slow').show
      setTimeout(() => {
        $('.quform-success-message').remove();
      }, 3000)
      $("#btnSub").removeAttr("disabled");
      $('#fullName')[0].style.display = 'none';
      $('#emailText')[0].style.display = 'none';
      $('#company')[0].style.display = 'none';
      $('.enForm')[0].reset();
      window.location.href = '/subSuccess.html';
    }
  }, 1000);

  return false;
})
