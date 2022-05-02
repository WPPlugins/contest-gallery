cgJsClass.gallery.uploadStatic.functions = {
    cgPreviewOnloadStatic: function (fileReaderBase64, index, $cg_upload_form_container){

        var $cg_form_div_image_step = $cg_upload_form_container.find('.cg_form_div_image_step:eq( '+index+' )');
        $cg_form_div_image_step.find('.cg_input_image_upload_label').addClass('cg_hide');
        fileReaderBase64.onload = function () {

            var base64url = this.result;

            setTimeout(function () {
                $cg_form_div_image_step.find('.cg_form_div_image_upload').addClass('cg_form_div_image_upload_added');
                $cg_form_div_image_step.find('.cg_form_div_image_upload_preview').find('#cg_form_div_image_upload_preview_div_container' + index).removeClass('cg_form_div_skeleton_box');
                $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).append(
                    jQuery('<div class="cg_form_div_image_upload_preview_img" />').css({
                        'background': 'url("' + base64url + '") no-repeat center center',
                        'display': 'none'
                    })
                );
                var $cg_input_image_upload_label = $cg_form_div_image_step.find('.cg_input_image_upload_label').clone();
                $cg_input_image_upload_label.removeClass('cg_hide cg_input_image_upload_label').addClass('cg_input_image_upload_label_preview').text('');
                $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).prepend(
                    $cg_input_image_upload_label
                );
                $cg_form_div_image_step.find('.cg_form_div_image_upload_preview .cg_form_div_image_upload_preview_img').fadeIn();

                var UploadFormAppearance = jQuery('#UploadFormAppearance').val();

                if(UploadFormAppearance!=1){
                    $cg_form_div_image_step.find('.cg_form_div_inputs_container').slideDown(function (){
                        $cg_upload_form_container.find('.cg_form_upload_submit_div').removeClass('cg_hide');
                        $cg_form_div_image_step.find('.cg_form_div_image_remove').removeClass('cg_hide');
                    });
                }else{
                    $cg_form_div_image_step.find('.cg_form_div_image_remove').removeClass('cg_hide');
                }

            }, 1000);
            // this.result.split('data:application/pdf;base64,')[1];
        };
    },
    cgImageRemoveStatic: function ($,$cg_form_div_image_remove,$cg_upload_form_container){
        $cg_form_div_image_remove.addClass('cg_hide');
        $cg_upload_form_container.find('.cg_form_div_image_upload').removeClass('cg_form_div_image_upload_added');
        $cg_upload_form_container.find('.cg_input_image_upload_label').removeClass('cg_hide');
        $cg_upload_form_container.find('.cg_form_div_image_upload_preview').addClass('cg_hide');
        $cg_upload_form_container.find('.cg_input_image_upload_input').val('');
        $cg_upload_form_container.find('.cg_form_div_image_upload_preview_img').remove();

        var UploadFormAppearance = $('#UploadFormAppearance').val();

        if(UploadFormAppearance!=1){
            $cg_upload_form_container.find('.cg_form_div_inputs_container').slideUp(function (){
                $cg_upload_form_container.find('.cg_form_upload_submit_div').addClass('cg_hide');
                $cg_upload_form_container.find('.cg_form_div_image_remove').addClass('cg_hide');
            });
        }else{
            $cg_upload_form_container.find('.cg_form_div_image_remove').addClass('cg_hide');
        }

    }
}