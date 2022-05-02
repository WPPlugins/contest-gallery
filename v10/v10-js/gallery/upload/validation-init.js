cgJsClass.gallery.upload.validation.init = function($){
    // Scroll Function here
    $.fn.cgGoToGalleryUploadForm = function(gid) {
        $('#cgGalleryUploadForm'+gid).animate({
            scrollTop: $(this).offset().top - 40+'px'
        }, 'fast');
        return this; // for chaining...
    };

    /*I am not a robot captcha here*/

    // Prüfen der Wordpress Session id
    var check = cgJsClass.gallery.vars.wp_create_nonce;

    // hier noch keine gid übergeben als okein mainCGdivUploadForm+gid
    $('.mainCGdivUploadFormAjax .cg_captcha_not_a_robot_field_in_gallery').each(function () {

        var $element = $(this);
        var gid = $(this).attr('data-cg-gid');
        var idForInput = $(this).find('label').attr('for');

        $(this).find('>div').append("<input type='checkbox' class='cg_upload_form_field_in_gallery' id='"+idForInput+"' data-cg-gid='"+gid+"' >");

        //data-cg-gid='$galeryID'
    });

    // cg_recaptcha_form can be displayed only 1 time! Otherwise validation on second form does not work!
    $('.mainCGdivUploadFormAjax .cg_recaptcha_form').each(function(index){

        if(index>=1){
            $(this).closest('.cg_form_div').remove();
        }

    });

}