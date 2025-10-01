$(function() {
    $('#signupForm').submit(function(e) {
        e.preventDefault();
        $.ajax({
            url: 'register.php',
            type: 'POST',
            data: {
                username: $('#username').val(),
                password: $('#password').val(),
                age: $('#age').val(),
                dob: $('#dob').val(),
                contact: $('#contact').val()
            },
            success: function(res) {
                let data = JSON.parse(res);
                $('#signupMsg').text(data.message);
                if (data.success) {
                    setTimeout(() => window.location.href = 'login.html', 1000);
                }
            }
        });
    });
});
