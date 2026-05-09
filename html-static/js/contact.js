(function () {
  'use strict'

  var form = document.getElementById('contact-form')
  if (!form) return

  var successEl = document.getElementById('contact-success')
  var mainEl = document.getElementById('contact-main')

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim())
  }

  function validatePhone(value) {
    return String(value).replace(/\D/g, '').length >= 10
  }

  function clearErrors() {
    form.querySelectorAll('[data-error-for]').forEach(function (el) {
      el.textContent = ''
      el.hidden = true
    })
    form.querySelectorAll('.form-input--error').forEach(function (el) {
      el.classList.remove('form-input--error')
    })
  }

  function showError(fieldId, message) {
    var input = form.querySelector('#' + fieldId)
    var err = form.querySelector('[data-error-for="' + fieldId + '"]')
    if (input) input.classList.add('form-input--error')
    if (err) {
      err.textContent = message
      err.hidden = false
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault()
    clearErrors()

    var fullName = form.elements.fullName.value.trim()
    var workEmail = form.elements.workEmail.value.trim()
    var phone = form.elements.phone.value.trim()
    var industry = form.elements.industry.value
    var companySize = form.elements.companySize.value
    var privacyAgree = form.elements.privacyAgree.checked

    var ok = true
    if (!fullName) {
      showError('fullName', 'Full name is required')
      ok = false
    }
    if (!workEmail) {
      showError('workEmail', 'Work email is required')
      ok = false
    } else if (!validateEmail(workEmail)) {
      showError('workEmail', 'Enter a valid email address')
      ok = false
    }
    if (!phone) {
      showError('phone', 'Phone number is required')
      ok = false
    } else if (!validatePhone(phone)) {
      showError('phone', 'Enter a valid 10-digit phone number')
      ok = false
    }
    if (!industry) {
      showError('industry', 'Please select industry')
      ok = false
    }
    if (!companySize) {
      showError('companySize', 'Please select company size')
      ok = false
    }
    if (!privacyAgree) {
      showError('privacyAgree', 'Please agree to the Privacy Policy')
      ok = false
    }

    if (!ok) return

    form.reset()
    if (mainEl) mainEl.hidden = true
    if (successEl) successEl.hidden = false
    successEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
})()
