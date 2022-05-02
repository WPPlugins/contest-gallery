cgJsClass.gallery.uploadStatic.events = function ($){

    //- Funktion bilden

    $('.cg_input_image_upload_class').change(function (e) {
        $(this).closest('.cg_form_div').removeClass('cg_form_div_error cg_form_div_error_file_resolution').find('.cg_input_error').removeClass('cg_form_div_error_file_resolution').addClass('cg_hide');

        var $cg_upload_form_container = $('#cg_upload_form_container.cg_upload_form_container_shortcode_form');
        $cg_upload_form_container.find('.cg_form_div_image_upload_preview').empty();
        var all_files = $cg_upload_form_container.find('.cg_input_image_upload_class')[0].files;
        if (all_files.length < 1) {
            cgJsClass.gallery.uploadStatic.functions.cgImageRemoveStatic($,$cg_upload_form_container.find('.cg_form_div_image_remove'),$cg_upload_form_container);
        } else {
            $(this).closest('.cg_form_div_image_step').find('.cg_form_div_image_upload_preview').removeClass('cg_hide');
            cgJsClass.gallery.uploadStatic.cgCheckPic($,e, $(this),true);
        }

    });

// <<< Ende überprüfen der Change() Funktion

    $(document).on('click', '.cg_form_div_image_remove', function (e) {

        cgJsClass.gallery.uploadStatic.functions .cgImageRemoveStatic($,$(this),$(this).closest('.cg_upload_form_container'));

    });

    $(document).on('click', '#cg_users_upload_submit', function (e) {

        cgJsClass.gallery.uploadStatic.cgCheckFields($, e, $(this), true);

    });

    $(document).on('input change', '.cg_upload_form_field', function (e) {

        var $field = $(this);

        var elementVal = $field.val();

        var regexJapanese = /[\u3000-\u303F]|[\u3040-\u309F]|[\u30A0-\u30FF]|[\uFF00-\uFFEF]|[\u4E00-\u9FAF]|[\u2605-\u2606]|[\u2190-\u2195]|\u203B/g;
        var regexEmoticons = /(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/g;// this regex works better!!!

        if(regexJapanese.test(elementVal)){
            // do nothing then
        }else{
            if(regexEmoticons.test(elementVal)){
                $field.val(elementVal.replace(regexEmoticons, ''));
                return;
            }
        }

        if ($field.closest('form').hasClass('cg_form_validated')) {
            cgJsClass.gallery.uploadStatic.cgCheckFields($, e, $field);
        }

    });

    $(document).on('click', '.cg_input_error.cg_hide_image_upload', function (e) {

            $(this).closest('form').find('.cg_input_image_upload_label').click();

    });

}