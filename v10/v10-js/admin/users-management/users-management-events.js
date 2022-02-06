jQuery(document).ready(function($){

    $(document).on('click','#cgRegistrationSearchReset',function () {

        $('#cgUsersManagement').click();

    });

    $(document).on('click','#cg_create_user_data_csv_submit',function () {

        var $cg_create_user_data_csv = $('#cg_create_user_data_csv');

        $cg_create_user_data_csv.insertBefore('#cgRegistrationSearchSubmit');

        var $cgUsersManagementForm = $('#cgUsersManagementForm');
        $cgUsersManagementForm.removeClass('cg_load_backend_submit');
        $cgUsersManagementForm.find('#cgRegistrationSearchSubmit').click();

        setTimeout(function () {
            // set back hidden input field
            $cg_create_user_data_csv.appendTo('#cg_create_user_data_csv_container');
            $cgUsersManagementForm.removeClass('cg_load_backend_submit');
            $(this).removeClass('cg_disabled_no_pointer_events');
        },100)

    });

    $(document).on('click','#cg_input_image_upload_file_to_delete_button',function () {
        $(this).remove();
        $('#cg_input_image_upload_file_preview').remove();
        $('#cg_input_image_upload_file_to_delete_wp_id').prop('disabled',false);
        $('#cg_profile_image_removed').removeClass('cg_hide');
    });

});