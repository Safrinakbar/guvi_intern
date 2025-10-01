$(function() {
    $('#loginForm').submit(function(e) {
        e.preventDefault();
        $.ajax({
            url: 'login.php',
            type: 'POST',
            data: {
                username: $('#username').val(),
                password: $('#password').val()
            },
            success: function(res) {
                let data = JSON.parse(res);
                $('#loginMsg').text(data.message);
                if (data.success) {
                    localStorage.setItem('session_token', data.token);
                    setTimeout(() => window.location.href = 'profile.html', 1000);
                }
            }
        });
    });
});
