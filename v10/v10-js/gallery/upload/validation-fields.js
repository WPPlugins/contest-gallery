cgJsClass.gallery.upload.validation.cgCheckFieldsInGalleryForm = function($,e,$field,isOnSubmit,$cg_form_div_image_step,stepNumber, stepsLength){
    var gid = $field.attr('data-cg-gid');

    var $mainCGdivUploadForm = $field.closest('#mainCGdivUploadForm'+gid);

    var $cgGalleryUploadForm = $field.closest('#cgGalleryUploadForm'+gid);

    var preventDefault = cgJsData[gid].vars.upload.preventDefault;

    $cgGalleryUploadForm.addClass('cg_form_validated');

    //$cg_form_div_image_step.find('.cg_form_div:not(.cg_form_div_error_file_resolution)').removeClass('cg_form_div_error');
    //$cg_form_div_image_step.find('.cg_input_error:not(.cg_form_div_error_file_resolution)').addClass('cg_hide').empty();

    $cg_form_div_image_step.find('.cg_form_div_inputs_container .cg_form_div').removeClass('cg_form_div_error');
    $cg_form_div_image_step.find('.cg_form_div_inputs_container .cg_input_error').addClass('cg_hide').empty();
    $mainCGdivUploadForm.find('.cg_form_div.cg_form_div_image_upload_bulk').removeClass('cg_form_div_error');// remove for top bulk drag and drop general
    $mainCGdivUploadForm.find('.cg_form_div.cg_form_div_image_upload_bulk .cg_input_error').addClass('cg_hide').empty();// remove for top bulk drag and drop general

    var cg_ContestEnd = cgJsData[gid].options.general.ContestEnd;

    var cg_ContestEndTime = cgJsData[gid].options.general.ContestEndTime;
    if(cg_ContestEnd==1 && cg_ContestEndTime != 0){

        var ActualTimeSeconds = Math.round((new Date).getTime()/1000);

        if(ActualTimeSeconds>cg_ContestEndTime){

            cgJsClass.gallery.function.message.show(cgJsClass.gallery.language[gid].ThePhotoContestIsOver);

            cgJsClass.gallery.upload.functions.preventDefault(e,gid);
            return false;

        }

    }

        if(cg_ContestEnd==2){

//	var cg_photo_contest_over = $("#cg_photo_contest_over").val();
//	alert(cg_photo_contest_over);
            cgJsClass.gallery.function.message.show(cgJsClass.gallery.language[gid].ThePhotoContestIsOver);

            cgJsClass.gallery.upload.functions.preventDefault(e,gid);
            return false;

        }

        if($cgGalleryUploadForm.find('.cg_recaptcha_not_valid_in_gallery_form_error').length>=1
            &&
            !$cgGalleryUploadForm.find('.cg_recaptcha_not_valid_in_gallery_form_error').hasClass('cg_recaptcha_not_valid_in_gallery_form_error_success')){
            var cg_language_pleaseConfirm = cgJsClass.gallery.language[gid].pleaseConfirm;
            $cgGalleryUploadForm.find('.cg_recaptcha_not_valid_in_gallery_form_error').text(cg_language_pleaseConfirm).removeClass('cg_hide');
            $cgGalleryUploadForm.find('.cg_recaptcha_not_valid_in_gallery_form_error').closest('.cg_form_div').addClass('cg_form_div_error');
            cgJsClass.gallery.upload.functions.preventDefault(e,gid);
        }

        // var emailRegex = /^([\w-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$/;

        // new regEx RFC 5322
        var emailRegex = /^[a-zA-Z0-9_!#$%&’*+/=?`{|}~^.-]+@[a-zA-Z0-9.-]+$/;

        $cg_form_div_image_step.find('.cg_check_agreement_class').each(function( i ) {

            var checkIfNeed = $( this ).parent().find(".cg_form_required").val();

            if (checkIfNeed == 'on') {

                if(!$(this).prop('checked')){

                    $( this ).closest('.cg_form_div').find('.cg_input_error').removeClass('cg_hide').text(''+cgJsClass.gallery.language[gid].YouHaveToCheckThisAgreement+'');
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    cgJsClass.gallery.upload.functions.preventDefault(e,gid);

                }

            }

        });


        $cg_form_div_image_step.find('.cg_input_email_class').each(function( i ) {

            var email = $(this).val();

            var checkIfNeed = $( this ).parent().find(".cg_form_required").val();


            if (checkIfNeed == 'on' || email.length > 0) {

                if(email.length == 0){

                    $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(cgJsClass.gallery.language[gid].PleaseFillOut);
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    cgJsClass.gallery.upload.functions.preventDefault(e,gid);

                }

                if(email.length > 0){

                    if (!emailRegex.test(email)){

                        $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(cgJsClass.gallery.language[gid].EmailAdressHasToBeValid);
                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                        cgJsClass.gallery.upload.functions.preventDefault(e,gid);

                    }
                }

            }

            //alert('check: '+check);

        });

// Validate Emailadress --- ENDE



// Überprüfen ob die Anzahl der Buchstaben in den Feldern stimmt

        $cg_form_div_image_step.find('.cg_input_text_class').each(function( i ) {
            // $(this).attr( "width", "200px" );

            var minsize = $( this ).parent().find(".minsize").val();
            var maxsize = $( this ).parent().find(".maxsize").val();
            var checkIfNeed = $( this ).parent().find(".cg_form_required").val();

            var realsize = $( this ).val().length;

            // 	  alert('nf');

            var cg_min_characters_text = cgJsClass.gallery.language[gid].MinAmountOfCharacters;
            var cg_max_characters_text = cgJsClass.gallery.language[gid].MaxAmountOfCharacters;

            if (checkIfNeed == 'on') {

                if(realsize == 0){
                    $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(cgJsClass.gallery.language[gid].PleaseFillOut);
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    cgJsClass.gallery.upload.functions.preventDefault(e,gid);
                }
                else if (realsize<minsize) {

                    $( this ).parent().find('.cg_input_error').removeClass('cg_hide').empty();

                    $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_min_characters_text+': '+minsize+'');

                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');

                    cgJsClass.gallery.upload.functions.preventDefault(e,gid);
                }


                else if (realsize>maxsize) {

                    $( this ).parent().find('.cg_input_error').removeClass('cg_hide').empty();

                    $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_max_characters_text+': '+maxsize+'');

                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');

                    cgJsClass.gallery.upload.functions.preventDefault(e,gid);
                }

            }else{

                if(minsize && realsize>=1){

                    if (realsize<minsize) {

                        $( this ).parent().find('.cg_input_error').removeClass('cg_hide').empty();

                        $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_min_characters_text+': '+minsize+'');

                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');

                        cgJsClass.gallery.upload.functions.preventDefault(e,gid);

                    }
                }

                if(maxsize && realsize>=1){

                    if (realsize>maxsize) {

                        $( this ).parent().find('.cg_input_error').removeClass('cg_hide').empty();

                        $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_max_characters_text+': '+maxsize+'');

                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');

                        cgJsClass.gallery.upload.functions.preventDefault(e,gid);

                    }

                }

            }

        });

        $cg_form_div_image_step.find('.cg_input_date_class').each(function( i ) {
            // $(this).attr( "width", "200px" );

            var checkIfNeed = $( this ).parent().find(".cg_form_required").val();
            var realsize = $( this ).val().length;

            // 	  alert('nf');

            if (checkIfNeed == 'on') {

                if(realsize == 0){
                    $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(cgJsClass.gallery.language[gid].PleaseFillOut);
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    cgJsClass.gallery.upload.functions.preventDefault(e,gid);
                }
            }

        });

        // Überprüft ob URL verlangt ist und richtig geschrieben wird
        $cg_form_div_image_step.find('.cg_input_url_class').each(function( i ) {

            var cg_language_URLnotValid = cgJsClass.gallery.language[gid].URLnotValid;

            var checkIfNeed = $( this ).parent().find(".cg_form_required").val();
            if (checkIfNeed == 'on') {
                var value = $( this ).val();

                if(value.length==0){
                    $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(cgJsClass.gallery.language[gid].PleaseFillOut);
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    cgJsClass.gallery.upload.functions.preventDefault(e,gid);
                }
                else{
                    var result = value.match(/(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/g);
                    if(result == null){
                        $( this ).parent().find('.cg_input_error').removeClass('cg_hide').empty();
                        $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_language_URLnotValid+'');
                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');

                        cgJsClass.gallery.upload.functions.preventDefault(e,gid);

                    }
                }


            }

        });

        // Überprüfen ob leeres select field gewählt wurde
        $cg_form_div_image_step.find('.cg_input_select_class').each(function( i ) {

            var checkIfNeed = $( this ).parent().find(".cg_form_required").val();
            var cg_language_youHaveNotSelected = cgJsClass.gallery.language[gid].youHaveNotSelected;

            if (checkIfNeed == 'on') {

                if ($(this).val()=='0') {

                    $( this ).parent().find('.cg_input_error').removeClass('cg_hide').empty();
                    $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_language_youHaveNotSelected+'');

                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');

                    cgJsClass.gallery.upload.functions.preventDefault(e,gid);

                }

            }


        });


// Überprüfen ob die Anzahl der Buchstaben in den Kommentar-Feldern stimmt
        $cg_form_div_image_step.find('.cg_textarea_class').each(function( i ) {
            // $(this).attr( "width", "200px" );

            var minsize = $( this ).parent().find(".minsize").val();
            var maxsize = $( this ).parent().find(".maxsize").val();
            var checkIfNeed = $( this ).parent().find(".cg_form_required").val();

            var realsize = $( this ).val().length;

            var cg_min_characters_text = cgJsClass.gallery.language[gid].MinAmountOfCharacters;
            var cg_max_characters_text = cgJsClass.gallery.language[gid].MaxAmountOfCharacters;

            if (checkIfNeed == 'on') {

                if(realsize == 0){

                    $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(cgJsClass.gallery.language[gid].PleaseFillOut);
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    cgJsClass.gallery.upload.functions.preventDefault(e,gid);

                }

                else if (realsize<minsize) {

                    $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_min_characters_text+': '+minsize+'');
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    cgJsClass.gallery.upload.functions.preventDefault(e,gid);

                }

                else if (realsize>maxsize) {

                    $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_max_characters_text+': '+maxsize+'');
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    cgJsClass.gallery.upload.functions.preventDefault(e,gid);

                }
                else{

                }

            }else{

                if(minsize && realsize>=1){

                    if (realsize<minsize) {

                        $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_min_characters_text+': '+minsize+'');
                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                        cgJsClass.gallery.upload.functions.preventDefault(e,gid);

                    }
                }

                if(maxsize && realsize>=1){

                    if (realsize>maxsize) {

                        $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_max_characters_text+': '+maxsize+'');
                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                        cgJsClass.gallery.upload.functions.preventDefault(e,gid);

                    }

                }


            }

        });

        // Check captcha I am not a robot
        if($cgGalleryUploadForm.find('.cg_captcha_not_a_robot_field_in_gallery  input[type="checkbox"]' ).length >= 1 && !$cgGalleryUploadForm.find('.cg_captcha_not_a_robot_field_in_gallery  input[type="checkbox"]' ).prop('checked')){
            cgJsClass.gallery.upload.functions.preventDefault(e,gid);
            var cg_language_pleaseConfirm = cgJsClass.gallery.language[gid].pleaseConfirm;
            $cgGalleryUploadForm.find('.cg_captcha_not_a_robot_field_in_gallery').find('.cg_input_error').removeClass('cg_hide').text(cg_language_pleaseConfirm);
        }

        //Funktion zum Überprüfen des Bildes
        cgJsClass.gallery.upload.validation.checkPicCgGalleryUpload($,e,gid,undefined,false,$cg_form_div_image_step,isOnSubmit,stepNumber,stepsLength,$mainCGdivUploadForm);

// Überprüfen ob die Anzahl der Buchstaben in den Feldern stimmt --- ENDE

        /*if (check == 1) {
        alert('Form has to be blocked');



        cgJsClass.gallery.upload.functions.preventDefault(e,gid);
        } */

//});

    }