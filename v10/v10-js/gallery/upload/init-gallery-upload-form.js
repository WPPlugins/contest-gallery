cgJsClass.gallery.upload = {
    init: function ($) {

        $(document).on('click','.cg-gallery-upload',function () {

            var gid = $(this).attr('data-cg-gid');
            $('html').addClass('cg_no_scroll');
            $('body').addClass('cg_frame_opened');
            $('#mainCGdivUploadFormLdsDualRing'+gid).addClass('cg_hide');

            $('#mainCGdivUploadFormResult'+gid).addClass('cg_hide');
            $('#mainCGdivUploadFormResultFailed'+gid).addClass('cg_hide');

            $('#mainCGdivUploadFormContainer'+gid).removeClass('cg_hide');
            $('#mainCGdivUploadForm'+gid+' .cg_form_div').removeClass('cg_form_div_error');
            $('#mainCGdivUploadForm'+gid+' .cg_input_error').addClass('cg_hide').empty();

            cgJsClass.gallery.vars.openedUploadFormGalleryId = gid;

            var mainCGdivUploadForm = $('#mainCGdivUploadForm'+gid);
            mainCGdivUploadForm.css('height','unset');

            cgJsClass.gallery.upload.resize(mainCGdivUploadForm);

            // cg_invisible invisible für height berechnung
            mainCGdivUploadForm.appendTo('body').removeClass('cg_hide').addClass('cg_invisible');

            cgJsClass.gallery.upload.resizeVertical(mainCGdivUploadForm);


            mainCGdivUploadForm.appendTo('body').removeClass('cg_invisible');

            cgJsClass.gallery.upload.addCloseUploadFrameOnBodyClick($);

        });

        $(document).on('click','.cg-close-upload-form',function () {

            var gid = $(this).attr('data-cg-gid');
            $('html').removeClass('cg_no_scroll');

            cgJsClass.gallery.upload.close(gid);


        });

        cgJsClass.gallery.upload.validation($);

    },
    addCloseUploadFrameOnBodyClick: function($){

        return;
        $('body').on('click',function (e) {

            var gid = cgJsClass.gallery.vars.openedUploadFormGalleryId;

            $(this).addClass('cg_frame_opened')

            var container = $("#mainCGdivUploadForm"+gid);

            if(container.hasClass('cg_disabled')){
                return false;
            }

            var cgCloseUploadFormButton = $("#cgCloseUploadForm"+gid);

            if (!container.is(e.target) // if the target of the click isn't the container...
                && container.has(e.target).length === 0) // ... nor a descendant of the container
            {
                cgJsClass.gallery.upload.close(cgJsClass.gallery.vars.openedUploadFormGalleryId);
            }
            if (cgCloseUploadFormButton.is(e.target) // if the target of the click isn't the container...
                || cgCloseUploadFormButton.has(e.target).length >= 1) // ... nor a descendant of the container
            {
                cgJsClass.gallery.upload.close(cgJsClass.gallery.vars.openedUploadFormGalleryId);
            }

        });

    },
    close: function(gid){

        var mainCGdivUploadForm = jQuery('#mainCGdivUploadForm'+gid);
        mainCGdivUploadForm.prependTo('#cgGalleryViewSortControl'+gid).addClass('cg_hide');

        cgJsClass.gallery.vars.openedUploadFormGalleryId = null;
     //   this.removeCloseUploadFrameOnBodyClick();

    },
    removeCloseUploadFrameOnBodyClick: function(){

      //  jQuery('body.cg_frame_opened').off('click');
     //   jQuery('body').removeClass('cg_frame_opened');

    },
    resize: function (mainCGdivUploadForm){

        // Berechnung Abstand horizontal
        var windowWidth = jQuery(window).width();

        if(windowWidth <= 800){
            var widthUploadForm = windowWidth-60;
            mainCGdivUploadForm.css({
                'left':0
            });
        }else{
            var widthUploadForm = windowWidth/100*80;
            if(windowWidth <= 800){
                widthUploadForm = 800;
            }
            var left = (windowWidth-widthUploadForm)/2-30;
            mainCGdivUploadForm.css('left',left+'px');
        }

        mainCGdivUploadForm.width(widthUploadForm);




    },
    resizeVertical: function (mainCGdivUploadForm){

        // Berechnung Abstand vertical
        var windowHeight = jQuery(window).height();
        var mainCGdivUploadFormHeight = mainCGdivUploadForm.height();
        if(mainCGdivUploadFormHeight < windowHeight){
            var distanceTop = (windowHeight-mainCGdivUploadFormHeight)/2-10;
            mainCGdivUploadForm.css('top',distanceTop+'px');
        }

    },
    submitForm: function (e,$,gid) {

            e.preventDefault();

            $('#mainCGdivUploadFormContainer'+gid).addClass('cg_hide');
            var mainCGdivUploadForm = $('#mainCGdivUploadForm'+gid);
            mainCGdivUploadForm.addClass('cg_disabled').find('.cg-lds-dual-ring-div-gallery-hide').removeClass('cg_hide');

            var uploadFormHeight = mainCGdivUploadForm.outerHeight();

            cgJsClass.gallery.upload.resizeVertical(mainCGdivUploadForm);

            var form = document.getElementById('cgGalleryUploadForm'+gid);
            var formPostData = new FormData(form);
          //  var formPostData = new FormData();
            var file_data = $('#mainCGdivUploadForm'+gid+' .cg_input_image_upload_id_in_gallery').prop('files')[0];
       // console.log(file_data)

        formPostData.append('action', 'post_cg_gallery_form_upload');
            formPostData.append('GalleryID', gid);
            formPostData.append('cg_from_gallery_form_upload', true);
            formPostData.append('cg_upload_action', true);
            formPostData.append('file', file_data);
       // console.log(formPostData)

            // AJAX Call - Submit Form
            $.ajax({
                url: post_cg_gallery_form_upload_wordpress_ajax_script_function_name.cg_gallery_form_upload_ajax_url,
                method: 'post',
                data: formPostData,
/*                data : {
                    action : 'post_cg_gallery_form_upload',
                    gid : 111,
                    pid : 222,
                    value : 3333
                },*/
                dataType: null,
                contentType: false,
                processData: false
            }).done(function(response) {

                var script = $(response).text();
                eval(script);

                $('#mainCGdivUploadForm'+gid).show();

                $('#mainCGdivUploadForm'+gid).removeClass('cg_disabled').css('height',uploadFormHeight+'px').find('.cg-lds-dual-ring-div-gallery-hide').addClass('cg_hide');

                var mainCGdivUploadFormContainer = $('#mainCGdivUploadFormContainer'+gid);
                mainCGdivUploadFormContainer.addClass('cg_hide');
                mainCGdivUploadFormContainer.find('.cg_input_image_upload_id_in_gallery, .cg_input_text_class, .cg_textarea_class, .cg_input_url_class').val('');
                mainCGdivUploadFormContainer.find('input[type="checkbox"]').prop('checked',false);
                mainCGdivUploadFormContainer.find('option:selected').prop('selected',false);

                //$('#mainCGdivUploadFormResult'+gid).append($('<div/>').html(cgJsData[gid].options.pro.GalleryUploadConfirmationText).text().replace(/&nbsp;/g,"<br/><br/><br/>"));
                $('#mainCGdivUploadFormResult'+gid).removeClass('cg_hide');
                var mainCGdivUploadForm = $('#mainCGdivUploadForm'+gid);
                cgJsClass.gallery.upload.resizeVertical(mainCGdivUploadForm);

                $('#cgSearchInput'+gid).val('');


            }).fail(function(xhr, status, error) {

                $('#mainCGdivUploadForm'+gid).removeClass('cg_disabled').css('height',uploadFormHeight+'px').find('.cg-lds-dual-ring-div-gallery-hide').addClass('cg_hide');

                var mainCGdivUploadFormContainer = $('#mainCGdivUploadFormContainer'+gid);
                mainCGdivUploadFormContainer.addClass('cg_hide');
                mainCGdivUploadFormContainer.find('.cg_input_image_upload_id_in_gallery, .cg_input_text_class, .cg_textarea_class, .cg_input_url_class').val('');
                mainCGdivUploadFormContainer.find('input[type="checkbox"]').prop('checked',false);
                mainCGdivUploadFormContainer.find('option:selected').prop('selected',false);

                $('#mainCGdivUploadFormResultFailed'+gid).html('<p>Upload failed. Please contact administrator.</p>');
                $('#mainCGdivUploadFormResultFailed'+gid).removeClass('cg_hide');

                var mainCGdivUploadForm = $('#mainCGdivUploadForm'+gid);
                cgJsClass.gallery.upload.resizeVertical(mainCGdivUploadForm);

            }).always(function() {

            });

    },
    cg_upload_form_e_prevent_default: 0
};
