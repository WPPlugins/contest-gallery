jQuery(document).ready(function($){

    $(document).on('focusout',"#nickname",function (e) {

        var errorMessage = $('#cg_language_ThisNicknameAlreadyExists').val();
        var $errorMessageContainer = $('<p class="cg_input_error" id="cg_input_error_ThisNicknameAlreadyExists">'+errorMessage+'</p>');

        var $form = $('#your-profile');
        $form.find('input[name="action"]').prop('disabled',true);
        $form.find('#post_cg_check_nickname_edit_profile').prop('disabled',false);
        $form.find('#cg_input_error_ThisNicknameAlreadyExists').remove();

        var form = document.getElementById('your-profile');
        var formPostData = new FormData(form);

        $.ajax({
            url: 'admin-ajax.php',
            method: 'post',
            data: formPostData,
            dataType: null,
            contentType: false,
            processData: false
        }).done(function (response) {

            $form.find('input[name="action"]').prop('disabled',false);
            $form.find('#post_cg_check_nickname_edit_profile').prop('disabled',true);

            if(response.indexOf('nickname-exists') > - 1){
                $form.find('#submit').prop('disabled',true);
                $errorMessageContainer.insertAfter($form.find('#nickname'));
            }else{
                $form.find('#submit').prop('disabled',false);
            }

            return;

        }).fail(function (xhr, status, error) {

            $form.find('input[name="action"]').prop('disabled',false);
            $form.find('#post_cg_check_nickname_edit_profile').prop('disabled',true);
            $form.find('#submit').prop('disabled',false);

            return;

        }).always(function () {

        });

    });

    $(document).on('submit',"#your-profile",function (e) {
        $(this).find('#post_cg_check_nickname_edit_profile').remove();
        $(this).find('input[name="action"]').prop('disabled',false);// not forget to do this, might be disable after check!
    });

});