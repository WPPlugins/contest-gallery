jQuery(document).ready(function($){

    $(document).on('click','#cgRegistrationSearchReset',function () {

        $('#cgUsersManagement').click();

    });

    $(document).on('click','#cg_create_user_data_csv_submit',function () {

        var $cg_create_user_data_csv = $('#cg_create_user_data_csv');

        $cg_create_user_data_csv.insertBefore('#cgRegistrationSearchSubmit');
        $('#cgRegistrationSearchSubmit').click();
        $cg_create_user_data_csv.appendTo('#cg_create_user_data_csv_container');


    });

});