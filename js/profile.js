$(function() {
    let token = localStorage.getItem('session_token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }
    
    $.ajax({
        url: 'profile.php',
        type: 'POST',
        data: { action: 'fetch', token: token },
        success: function(res) {
            let data = JSON.parse(res);
            if (!data.success) {
                localStorage.removeItem('session_token');
                window.location.href = 'login.html';
            } else {
                $('#username').val(data.user.username);
                $('#age').val(data.user.age);
                $('#dob').val(data.user.dob);
                $('#contact').val(data.user.contact);
            }
        }
    });

    $('#profileForm').submit(function(e) {
        e.preventDefault();
        $.ajax({
            url: 'profile.php',
            type: 'POST',
            data: {
                action: 'update',
                token: token,
                age: $('#age').val(),
                dob: $('#dob').val(),
                contact: $('#contact').val()
            },
            success: function(res) {
                let data = JSON.parse(res);
                $('#profileMsg').text(data.message);
            }
        });
    });

   
    $('#logoutBtn').click(function() {
        localStorage.removeItem('session_token');
        window.location.href = 'login.html';
    });
});
