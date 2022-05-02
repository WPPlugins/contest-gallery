cgJsClass.gallery.uploadStatic.cgCheckFields = function ($,e, $field, submit){

        //var gid = $field.closest('form').attr('data-cg-gid');

        $field.closest('form').addClass('cg_form_validated');

        $("#cg_upload_form_e_prevent_default").val(0);

        var $form = $field.closest('form');

        $form.find('.cg_form_div:not(.cg_form_div_error_file_resolution)').removeClass('cg_form_div_error');

        $form.find('.cg_input_error:not(.cg_form_div_error_file_resolution)').addClass('cg_hide').empty();

        var cg_ContestEnd = $("#cg_ContestEnd").val();

        var cg_ContestEndTime = $("#cg_ContestEndTime").val();
        if (cg_ContestEnd == 1 && cg_ContestEndTime != 0) {

            var ActualTimeSeconds = Math.round((new Date).getTime() / 1000);
            //alert(actualTime);

            //alert(cg_ContestEndTime);

            if (ActualTimeSeconds > cg_ContestEndTime) {

                //	var cg_photo_contest_over = $("#cg_photo_contest_over").val();
                //	alert(cg_photo_contest_over);

                cgJsClass.gallery.function.message.show($("#cg_ThePhotoContestIsOver_dialog").val(),undefined,undefined,undefined,undefined,undefined,true);

                e.preventDefault();
                return false;

            }

        }

        if (cg_ContestEnd == 2) {

//	var cg_photo_contest_over = $("#cg_photo_contest_over").val();
//	alert(cg_photo_contest_over);
            cgJsClass.gallery.function.message.show($("#cg_ThePhotoContestIsOver_dialog").val(),undefined,undefined,undefined,undefined,undefined,true);

            e.preventDefault();
            return false;


        }


        if ($('.cg_recaptcha_not_valid_simple_form_error').length >= 1) {
            var cg_language_pleaseConfirm = $("#cg_language_pleaseConfirm").val();
            $('.cg_recaptcha_not_valid_simple_form_error').text(cg_language_pleaseConfirm).removeClass('cg_hide');
            $("#cg_upload_form_e_prevent_default").val(1);
            $('.cg_recaptcha_not_valid_simple_form_error').closest('.cg_form_div').addClass('cg_form_div_error');
            e.preventDefault();
        }


        // var emailRegex = /^([\w-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$/;

        // new regEx RFC 5322
        var emailRegex = /^[a-zA-Z0-9_!#$%&’*+/=?`{|}~^.-]+@[a-zA-Z0-9.-]+$/;

        $("#cg_upload_form_container.cg_upload_form_container_shortcode_form .cg_check_agreement_class").each(function (i) {

            var checkIfNeed = $(this).closest('.cg_form_div').find(".cg_form_required").val();

            if (checkIfNeed == 'on') {

                if (!$(this).prop('checked')) {

                    $(this).closest('.cg_form_div').find('.cg_input_error').removeClass('cg_hide').text('' + $("#cg_check_agreement").val() + '');
                    $("#cg_upload_form_e_prevent_default").val(1);
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    e.preventDefault();

                }

            }


        });


        $("#cg_upload_form_container.cg_upload_form_container_shortcode_form .cg_input_email_class").each(function (i) {


            var email = $(this).val();

            var checkIfNeed = $(this).parent().find(".cg_form_required").val();


            if (checkIfNeed == 'on' || email.length > 0) {

                if (email.length == 0) {

                    $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + $('#cg_language_PleaseFillOut').val() + '');
                    $("#cg_upload_form_e_prevent_default").val(1);
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    e.preventDefault();

                }

                if (email.length > 0) {

                    if (!emailRegex.test(email)) {

                        $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + $("#cg_check_email_upload").val() + '');
                        $("#cg_upload_form_e_prevent_default").val(1);
                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                        e.preventDefault();

                    }
                }

            }

            //alert('check: '+check);

        });

// Validate Emailadress --- ENDE


// Überprüfen ob die Anzahl der Buchstaben in den Feldern stimmt

        $("#cg_upload_form_container.cg_upload_form_container_shortcode_form .cg_input_text_class").each(function (i) {
            // $(this).attr( "width", "200px" );

            var minsize = $(this).parent().find(".minsize").val();
            var maxsize = $(this).parent().find(".maxsize").val();
            var checkIfNeed = $(this).parent().find(".cg_form_required").val();

            var realsize = $(this).val().length;

            // 	  alert('nf');

            var cg_min_characters_text = $("#cg_min_characters_text").val();
            var cg_max_characters_text = $("#cg_max_characters_text").val();
            if (checkIfNeed == 'on') {


                if (realsize == 0) {

                    $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + $('#cg_language_PleaseFillOut').val() + '');
                    $("#cg_upload_form_e_prevent_default").val(1);
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    e.preventDefault();

                }

                if (realsize < minsize && realsize!=0) {


                    $(this).parent().find('.cg_input_error').removeClass('cg_hide').empty();

                    $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + cg_min_characters_text + ': ' + minsize + '');


                    $("#cg_upload_form_e_prevent_default").val(1);

                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');

                    e.preventDefault();
                }


                if (realsize > maxsize) {


                    $(this).parent().find('.cg_input_error').removeClass('cg_hide').empty();

                    $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + cg_max_characters_text + ': ' + maxsize + '');

                    $("#cg_upload_form_e_prevent_default").val(1);

                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');

                    e.preventDefault();
                }

            } else {

                if (minsize && realsize >= 1) {

                    if (realsize < minsize) {


                        $(this).parent().find('.cg_input_error').removeClass('cg_hide').empty();

                        $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + cg_min_characters_text + ': ' + minsize + '');


                        $("#cg_upload_form_e_prevent_default").val(1);

                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');

                        e.preventDefault();
                    }
                }


                if (maxsize && realsize >= 1) {

                    if (realsize > maxsize) {

                        $(this).parent().find('.cg_input_error').removeClass('cg_hide').empty();

                        $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + cg_max_characters_text + ': ' + maxsize + '');

                        $("#cg_upload_form_e_prevent_default").val(1);

                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');

                        e.preventDefault();
                    }

                }


            }


        });


        $("#cg_upload_form_container.cg_upload_form_container_shortcode_form .cg_input_date_class").each(function (i) {
            // $(this).attr( "width", "200px" );

            var checkIfNeed = $(this).parent().find(".cg_form_required").val();

            var realsize = $(this).val().length;


            if (checkIfNeed == 'on') {


                if (realsize == 0) {

                    $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + $('#cg_language_PleaseFillOut').val() + '');
                    $("#cg_upload_form_e_prevent_default").val(1);
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    e.preventDefault();

                }

            }

        });

        // Überprüft ob URL verlangt ist und richtig geschrieben wird
        $("#cg_upload_form_container.cg_upload_form_container_shortcode_form .cg_input_url_class").each(function (i) {

            var cg_language_URLnotValid = $("#cg_language_URLnotValid").val();

            var checkIfNeed = $(this).parent().find(".cg_form_required").val();
            if (checkIfNeed == 'on') {
                var value = $(this).val();

                if (value.length == 0) {
                    $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + $('#cg_language_PleaseFillOut').val() + '');
                    $("#cg_upload_form_e_prevent_default").val(1);
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    e.preventDefault();
                }
                else {
                    var result = value.match(/(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/g);
                    if (result == null) {
                        $(this).parent().find('.cg_input_error').removeClass('cg_hide').empty();
                        $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + cg_language_URLnotValid + '');
                        $("#cg_upload_form_e_prevent_default").val(1);
                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');

                        e.preventDefault();

                    }
                }


            }

        });

        // Überprüfen ob leeres select field gewählt wurde

        $("#cg_upload_form_container.cg_upload_form_container_shortcode_form .cg_input_select_class").each(function (i) {
            // $(this).attr( "width", "200px" );

            var checkIfNeed = $(this).parent().find(".cg_form_required").val();
            var cg_language_youHaveNotSelected = $("#cg_language_youHaveNotSelected").val();


            if (checkIfNeed == 'on') {

                if ($(this).val() == '0') {

                    $(this).closest('.cg_form_div').find('.cg_input_error').removeClass('cg_hide').empty();
                    $(this).closest('.cg_form_div').find('.cg_input_error').removeClass('cg_hide').text('' + cg_language_youHaveNotSelected + '');

                    $("#cg_upload_form_e_prevent_default").val(1);

                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');

                    e.preventDefault();

                }

            }


        });


// Überprüfen ob die Anzahl der Buchstaben in den Kommentar-Feldern stimmt

        $("#cg_upload_form_container.cg_upload_form_container_shortcode_form .cg_textarea_class").each(function (i) {
            // $(this).attr( "width", "200px" );

            var minsize = $(this).parent().find(".minsize").val();
            var maxsize = $(this).parent().find(".maxsize").val();
            var checkIfNeed = $(this).parent().find(".cg_form_required").val();

            var realsize = $(this).val().length;

            var cg_min_characters_text = $("#cg_min_characters_text").val();
            var cg_max_characters_text = $("#cg_max_characters_text").val();
            //  alert(realsize);
            //  alert(maxsize);

            if (checkIfNeed == 'on') {

                if (realsize == 0) {

                    $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + $('#cg_language_PleaseFillOut').val() + '');
                    $("#cg_upload_form_e_prevent_default").val(1);
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    e.preventDefault();

                }

                else if (realsize < minsize && realsize!=0) {

                    $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + cg_min_characters_text + ': ' + minsize + '');
                    $("#cg_upload_form_e_prevent_default").val(1);
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    e.preventDefault();

                }

                else if (realsize > maxsize) {

                    $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + cg_max_characters_text + ': ' + maxsize + '');
                    $("#cg_upload_form_e_prevent_default").val(1);
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                    e.preventDefault();

                }
                else {

                }

            } else {

                if (minsize && realsize >= 1) {

                    if (realsize < minsize) {

                        $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + cg_min_characters_text + ': ' + minsize + '');
                        $("#cg_upload_form_e_prevent_default").val(1);
                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                        e.preventDefault();

                    }
                }

                if (maxsize && realsize >= 1) {

                    if (realsize > maxsize) {

                        $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + cg_max_characters_text + ': ' + maxsize + '');
                        $("#cg_upload_form_e_prevent_default").val(1);
                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                        e.preventDefault();

                    }

                }

            }


        });

        // Check captcha I am not a robot
        if ($("#cg_captcha_not_a_robot_field  input[type='checkbox']").length >= 1 && $("#cg_captcha_not_a_robot_field  input[type='checkbox']").is(':checked') === false) {
            e.preventDefault();
            var cg_language_pleaseConfirm = $("#cg_language_pleaseConfirm").val();
            $("#cg_captcha_not_a_robot_field").find('.cg_input_error').removeClass('cg_hide').text(cg_language_pleaseConfirm);
            $("#cg_upload_form_e_prevent_default").val(1);

        }


        //alert("check: "+check);

        // alert('end');

        //Funktion zum Überprüfen des Bildes
        cgJsClass.gallery.uploadStatic.cgCheckPic($,e);

        // Falls das Bild in der Funktion nicht zugelassen wird, wird da der Wert für prevent default auf 1 gesetzt.
        var cg_upload_form_e_prevent_default = $("#cg_upload_form_e_prevent_default").val();
        var cg_upload_form_e_prevent_default_file_resolution = $("#cg_upload_form_e_prevent_default_file_resolution").val();
        var cg_upload_form_e_prevent_default_file_not_loaded = $("#cg_upload_form_e_prevent_default_file_not_loaded").val();


        if (cg_upload_form_e_prevent_default == 1 || cg_upload_form_e_prevent_default_file_resolution == 1 || cg_upload_form_e_prevent_default_file_not_loaded == 1) {

            e.preventDefault();

            if (submit === true) {
                $(".cg_form_div_error").cgGoTo();
            }


        } else {

            if (submit === true) {


                // NICHT NOTWENDIG!!!! DA ES ZUM SITE RELOAD KOMMT!!!
                // Korgieren der Anzahl der hochgeladen wurde, falls auf der selben Seite nochmal hochgeladen wird
                //   $('#cgRegUserMaxUploadCount').val(parseInt($('#cgRegUserMaxUploadCount'+gid).val()) + cgJsClass.gallery.vars.upload.newUploadedFilesAmount);
                //   $('#cgRegUserMaxUploadCountInGallery'+gid).val(parseInt($('#cgRegUserMaxUploadCountInGallery'+gid).val()) + cgJsClass.gallery.vars.upload.newUploadedFilesAmount);
                //    var userGid = gid+'-u';// falls es eine user gallery auf der Seite gibt
                //   $('#cgRegUserMaxUploadCountInGallery'+userGid).val(parseInt($('#cgRegUserMaxUploadCountInGallery'+userGid).val()) + cgJsClass.gallery.vars.upload.newUploadedFilesAmount);

                contGallSubmitLoaderShow($, $field);

            }

        }

// Überprüfen ob die Anzahl der Buchstaben in den Feldern stimmt --- ENDE

        /*if (check == 1) {
        alert('Form has to be blocked');



        e.preventDefault();
        } */


//});

}