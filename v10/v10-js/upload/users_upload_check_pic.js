cgJsClass.gallery.uploadStatic.cgCheckPic = function ($,e, $imageUploadField, isOnChange){

        var test = 0;

        $imageUploadField.closest('.cg_form_div:not(.cg_form_div_error_file_resolution)').removeClass('cg_form_div_error');

        if (typeof $imageUploadField !== 'undefined') {
            $imageUploadField.closest('.cg_form_div').find('.cg_input_error:not(.cg_form_div_error_file_resolution)').addClass('cg_hide');
        }
//var filename = $('input[type=file]')[0].files[0].name;
        var filename = $imageUploadField.val().split('\\').pop();

        if (!filename) {

            var cg_no_picture_is_choosed = $("#cg_no_picture_is_choosed").val();
            $imageUploadField.parent().find('.cg_input_error').removeClass('cg_hide').text('' + cg_no_picture_is_choosed + '');
            $("#cg_upload_form_e_prevent_default").val(1);
            $imageUploadField.closest('.cg_form_div').addClass('cg_form_div_error');
            e.preventDefault();

        }
        else {

            $('.cg_input_error_image_upload').empty();

            var fileType = $imageUploadField.get(0).files[0].type;
            var fileTypeEndingString = filename.split('.')[filename.split('.').length - 1].toLowerCase();
            var allowedFileEndings = ['jpg', 'jpeg', 'gif', 'png'];

            var result = true;

            var restrictJpg = $("#restrictJpg").val();
            var restrictPng = $("#restrictPng").val();
            var restrictGif = $("#restrictGif").val();

            if (restrictJpg == 1) {
                var MaxResJPGwidth = $("#MaxResJPGwidth").val();
                var MaxResJPGheight = $("#MaxResJPGheight").val();
            }
            if (restrictPng == 1) {
                var MaxResPNGwidth = $("#MaxResPNGwidth").val();
                var MaxResPNGheight = $("#MaxResPNGheight").val();
            }
            if (restrictGif == 1) {
                var MaxResGIFwidth = $("#MaxResGIFwidth").val();
                var MaxResGIFheight = $("#MaxResGIFheight").val();
            }

            var isFileTypeNotAllowed = false;


            if ((fileType != 'image/jpeg' && fileType != 'image/png' && fileType != 'image/gif') || allowedFileEndings.indexOf(fileTypeEndingString) == -1) {
                var cg_file_not_allowed = $("#cg_file_not_allowed").val();
                $imageUploadField.parent().find('.cg_input_error').removeClass('cg_hide').text('' + cg_file_not_allowed + '');
                $("#cg_upload_form_e_prevent_default").val(1);
                $imageUploadField.closest('.cg_form_div').addClass('cg_form_div_error');
                e.preventDefault();
                result = false;
                isFileTypeNotAllowed = true;
            }


            //- Prüfen ob das berechtigte Bildformat übergeben wurde   --- ENDE

            //- Prüfen ob der Größe der Bilder in MB


            // Überprüfen ob der File größer ist als vorgegebene Uploadgröße

            var cg_shortcode_upload_form_upload_max_filesize = $("#cg_shortcode_upload_form_upload_max_filesize").val();
            var cg_shortcode_upload_form_upload_max_filesize_user_config = $("#cg_shortcode_upload_form_upload_max_filesize_user_config").val();

            //alert(cg_shortcode_upload_form_upload_max_filesize);
            //alert(cg_shortcode_upload_form_upload_max_filesize_user_config);
            // PHP ini configuration will be always prefered
            if (cg_shortcode_upload_form_upload_max_filesize < cg_shortcode_upload_form_upload_max_filesize_user_config) {
                var upload_max_filesize = cg_shortcode_upload_form_upload_max_filesize;
            }
            else {
                var upload_max_filesize = cg_shortcode_upload_form_upload_max_filesize_user_config;
            }

            //alert(upload_max_filesize);
            // Wenn Null dann sozusagen unlimited
            if (upload_max_filesize == 0) {
                upload_max_filesize = cg_shortcode_upload_form_upload_max_filesize;
            }
            //alert(upload_max_filesize);

            //alert(upload_max_filesize);

            var file = $imageUploadField[0].files[0];

            // alert('file: '+file);
            var sizePic = file.size;

            //Umwandeln in MegaByte
            sizePic = sizePic / 1000000;

            // alert(all_files.length);
            //alert("Aktuelle Größe: "+sizePic);

            var isSelectedFileToLarge = false;


            if (sizePic >= upload_max_filesize && !isFileTypeNotAllowed) {

                isSelectedFileToLarge = true;

                var cg_file_size_to_big = $("#cg_file_size_to_big").val();

                $imageUploadField.parent().find('.cg_input_error').removeClass('cg_hide').text('' + cg_file_size_to_big + ': ' + upload_max_filesize + 'MB');
                $("#cg_upload_form_e_prevent_default").val(1);
                $imageUploadField.closest('.cg_form_div').addClass('cg_form_div_error');
                e.preventDefault();
                result = false;

            }

            if(!isSelectedFileToLarge && $('#cg_upload_form_e_prevent_default_file_resolution').val()!=1){
                $imageUploadField.closest('.cg_form_div').removeClass('cg_form_div_error_file_resolution');
                $imageUploadField.parent().find('.cg_input_error').removeClass('cg_form_div_error_file_resolution');
            }

            // Überprüfen ob der File größer ist als vorgegebene Uploadgröße --- ENDE


            // Überprüfen ob Bulk Upload aktiviert ist und die Anzahl wieviel Bilder hochgeladen werden können

            var ActivateBulkUpload = $("#ActivateBulkUpload").val();

            var all_files = $imageUploadField[0].files;


            // console.log('all_files');
            // console.log(all_files);


            // Max users upload check

            // console.log($('#cgRegUserUploadOnly').val());
            //console.log($('#cgRegUserMaxUpload').val());

            if ($('#cgRegUserUploadOnly').val() >= 1 && $('#cgRegUserMaxUpload').val() >= 1) {

                $("#cg_upload_form_container.cg_upload_form_container_shortcode_form .cg_input_image_upload_class").each(function (i) {

                    var filesCount = all_files.length;
                    //cgJsClass.gallery.vars.upload.newUploadedFilesAmount = filesCount;

                    var filesCountTotal = parseInt($('#cgRegUserMaxUploadCount').val()) + filesCount;

                    //console.log($('#cgRegUserMaxUpload').val());
                    //  console.log(filesCountTotal);

                    if (filesCountTotal > $('#cgRegUserMaxUpload').val()) {

                        $(this).parent().find('.cg_input_error').removeClass('cg_hide').text('' + $('#cg_language_MaximumAmountOfUploadsIs').val() + ': ' + $('#cgRegUserMaxUpload').val() + '');
                        $("#cg_upload_form_e_prevent_default").val(1);
                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                        e.preventDefault();
                        result = false;

                    }

                });

            }

            // Max users upload check --- END


            if (ActivateBulkUpload == 1) {

                var BulkUploadQuantity = $("#BulkUploadQuantity").val();
                var cgBulkUploadType = $("#cgBulkUploadType").val();
                var BulkUploadMinQuantity = $("#BulkUploadMinQuantity").val();
                //alert(BulkUploadQuantity);
                // Wenn Null dann sozusagen unlimited
                if (BulkUploadQuantity == 0) {
                    BulkUploadQuantity = 1000;
                }
                if (BulkUploadMinQuantity == 0) {
                    BulkUploadMinQuantity = 1;
                }
                //alert("all_files "+all_files);
                //alert("BulkUploadQuantity "+BulkUploadQuantity);

                if (all_files.length > BulkUploadQuantity && cgBulkUploadType==2) {

                    var cg_language_BulkUploadQuantityIs = $("#cg_language_BulkUploadQuantityIs").val();
                    $imageUploadField.parent().find('.cg_input_error').removeClass('cg_hide').text('' + cg_language_BulkUploadQuantityIs + ': ' + BulkUploadQuantity + '');
                    $("#cg_upload_form_e_prevent_default").val(1);
                    $imageUploadField.closest('.cg_form_div').addClass('cg_form_div_error');
                    e.preventDefault();
                    result = false;

                }

                if (all_files.length < BulkUploadMinQuantity && cgBulkUploadType==2) {

                    var cg_language_BulkUploadLowQuantityIs = $("#cg_language_BulkUploadLowQuantityIs").val();
                    $imageUploadField.parent().find('.cg_input_error').removeClass('cg_hide').text('' + cg_language_BulkUploadLowQuantityIs + ': ' + BulkUploadMinQuantity + '');
                    $("#cg_upload_form_e_prevent_default").val(1);
                    $imageUploadField.closest('.cg_form_div').addClass('cg_form_div_error');
                    e.preventDefault();
                    result = false;

                }

            }


            // Überprüfen ob Bulk Upload aktiviert ist und die Anzahl wieviel Bilder hochgeladen werden können --- ENDE

            // überprüfen auflösung für jpg
            // Check the resolution of a pic

            if (fileType == 'image/jpeg' && restrictJpg == 1 && !isSelectedFileToLarge && !isFileTypeNotAllowed) {

                if(isOnChange){
                    $("#cg_upload_form_e_prevent_default_file_not_loaded").val(1);
                }

                //alert('test');

                var _URL = window.URL || window.webkitURL;

                var file, img;
                if (file = $imageUploadField[0].files[0]) {
                    img = new Image();
                    // Aufgrund onload findet diese Prüfung als aller letztens staat!
                    img.onload = function () {
                        //    alert("testRES"+this.width + " " + this.height);

                        var isResolutionFail = false;


                        if (this.width > MaxResJPGwidth && MaxResJPGwidth != 0) {

                            //var cg_to_high_resolution = $("#cg_to_high_resolution").val();
                            //var cg_max_allowed_resolution_jpg = $("#cg_max_allowed_resolution_jpg").val();
                            var cg_max_allowed_width_jpg = $("#cg_max_allowed_width_jpg").val();
                            //alert(cg_max_allowed_width_jpg);
                            $imageUploadField.parent().find('.cg_input_error').addClass('cg_form_div_error_file_resolution').removeClass('cg_hide').text('' + cg_max_allowed_width_jpg + ': ' + MaxResJPGwidth + 'px');
                            $("#cg_upload_form_e_prevent_default").val(1);
                            $("#cg_upload_form_e_prevent_default_file_resolution").val(1);
                            $imageUploadField.closest('.cg_form_div').addClass('cg_form_div_error cg_form_div_error_file_resolution');
                            e.preventDefault();
                            result = false;
                            isResolutionFail = true;

                            // alert('geklappt!res');
                        }

                        if (this.height > MaxResJPGheight && MaxResJPGheight != 0) {


                            var cg_max_allowed_height_jpg = $("#cg_max_allowed_height_jpg").val();
                            //alert(cg_max_allowed_height_jpg);
                            $imageUploadField.parent().find('.cg_input_error').addClass('cg_form_div_error_file_resolution').removeClass('cg_hide').text('' + cg_max_allowed_height_jpg + ': ' + MaxResJPGheight + 'px');
                            $("#cg_upload_form_e_prevent_default").val(1);
                            $("#cg_upload_form_e_prevent_default_file_resolution").val(1);

                            $imageUploadField.closest('.cg_form_div').addClass('cg_form_div_error cg_form_div_error_file_resolution');
                            e.preventDefault();
                            result = false;
                            isResolutionFail = true;


                            // alert('geklappt!res');
                        }


                        $("#cg_upload_form_e_prevent_default_file_not_loaded").val(0);

                        if (!isResolutionFail) {
                            $("#cg_upload_form_e_prevent_default_file_resolution").val(0);
                            $imageUploadField.closest('.cg_form_div.cg_form_div_error.cg_form_div_error_file_resolution').removeClass('cg_form_div_error cg_form_div_error_file_resolution');
                            $imageUploadField.parent().find('.cg_input_error').removeClass('cg_form_div_error_file_resolution');
                        }


                    };

                    img.src = _URL.createObjectURL(file);


                }

            }

            // überprüfen auflösung für png
            if (fileType == 'image/png' && restrictPng == 1 && !isSelectedFileToLarge) {


                if(isOnChange){
                    $("#cg_upload_form_e_prevent_default_file_not_loaded").val(1);
                }

                var _URL = window.URL || window.webkitURL;

                var file, img;
                if (file = $imageUploadField[0].files[0]) {
                    img = new Image();
                    // Aufgrund onload findet diese Prüfung als aller letztens staat!
                    img.onload = function () {
                        //alert("testRES"+this.width + " " + this.height);
                        var isResolutionFail = false;

                        if (this.width > MaxResPNGwidth && MaxResPNGwidth != 0) {

                            var cg_max_allowed_width_png = $("#cg_max_allowed_width_png").val();
                            $imageUploadField.parent().find('.cg_input_error').addClass('cg_form_div_error_file_resolution').removeClass('cg_hide').text('' + cg_max_allowed_width_png + ': ' + MaxResPNGwidth + 'px');
                            $("#cg_upload_form_e_prevent_default").val(1);
                            $("#cg_upload_form_e_prevent_default_file_resolution").val(1);

                            $imageUploadField.closest('.cg_form_div').addClass('cg_form_div_error cg_form_div_error_file_resolution');
                            e.preventDefault();
                            result = false;

                            isResolutionFail = true;

                            //alert('geklappt!res');


                        }


                        if (this.height > MaxResPNGheight && MaxResPNGheight != 0) {

                            var cg_max_allowed_height_png = $("#cg_max_allowed_height_png").val();
                            $imageUploadField.parent().find('.cg_input_error').addClass('cg_form_div_error_file_resolution').removeClass('cg_hide').text('' + cg_max_allowed_height_png + ': ' + MaxResPNGheight + 'px');
                            $("#cg_upload_form_e_prevent_default").val(1);
                            $("#cg_upload_form_e_prevent_default_file_resolution").val(1);

                            $imageUploadField.closest('.cg_form_div').addClass('cg_form_div_error cg_form_div_error_file_resolution');
                            e.preventDefault();
                            result = false;

                            isResolutionFail = true;

                            //alert('geklappt!res');

                        }


                        $("#cg_upload_form_e_prevent_default_file_not_loaded").val(0);


                        if (!isResolutionFail) {
                            $("#cg_upload_form_e_prevent_default_file_resolution").val(0);
                            $imageUploadField.closest('.cg_form_div.cg_form_div_error.cg_form_div_error_file_resolution').removeClass('cg_form_div_error cg_form_div_error_file_resolution');
                            $imageUploadField.parent().find('.cg_input_error').removeClass('cg_form_div_error_file_resolution');


                        }

                    };

                    img.src = _URL.createObjectURL(file);


                }

            }

            // überprüfen auflösung für gif
            if (fileType == 'image/gif' && restrictGif == 1 && !isSelectedFileToLarge) {

                if(isOnChange){
                    $("#cg_upload_form_e_prevent_default_file_not_loaded").val(1);
                }

                var _URL = window.URL || window.webkitURL;

                var file, img;
                if (file = $imageUploadField[0].files[0]) {
                    img = new Image();
                    // Aufgrund onload findet diese Prüfung als aller letztens staat!
                    img.onload = function () {
                        //alert("testRES"+this.width + " " + this.height);

                        var isResolutionFail = false;

                        if (this.width > MaxResGIFwidth && MaxResGIFwidth != 0) {

                            var cg_max_allowed_width_gif = $("#cg_max_allowed_width_gif").val();
                            $imageUploadField.parent().find('.cg_input_error').addClass('cg_form_div_error_file_resolution').removeClass('cg_hide').text('' + cg_max_allowed_width_gif + ': ' + MaxResGIFwidth + 'px');
                            $("#cg_upload_form_e_prevent_default").val(1);
                            $("#cg_upload_form_e_prevent_default_file_resolution").val(1);

                            $imageUploadField.closest('.cg_form_div').addClass('cg_form_div_error cg_form_div_error_file_resolution');
                            e.preventDefault();
                            result = false;
                            isResolutionFail = true;
                            //alert('geklappt!res');


                        }


                        if (this.height > MaxResGIFheight && MaxResGIFheight != 0) {

                            var cg_max_allowed_height_gif = $("#cg_max_allowed_height_gif").val();
                            $imageUploadField.parent().find('.cg_input_error').addClass('cg_form_div_error_file_resolution').removeClass('cg_hide').text('' + cg_max_allowed_height_gif + ': ' + MaxResGIFheight + 'px');
                            $("#cg_upload_form_e_prevent_default").val(1);
                            $("#cg_upload_form_e_prevent_default_file_resolution").val(1);

                            $imageUploadField.closest('.cg_form_div').addClass('cg_form_div_error cg_form_div_error_file_resolution');
                            e.preventDefault();
                            result = false;

                            isResolutionFail = true;

                            //alert('geklappt!res');

                        }


                        $("#cg_upload_form_e_prevent_default_file_not_loaded").val(0);


                        if (!isResolutionFail) {
                            $("#cg_upload_form_e_prevent_default_file_resolution").val(0);
                            $imageUploadField.closest('.cg_form_div.cg_form_div_error.cg_form_div_error_file_resolution').removeClass('cg_form_div_error cg_form_div_error_file_resolution');
                            $imageUploadField.parent().find('.cg_input_error').removeClass('cg_form_div_error_file_resolution');
                        }


                    };

                    img.src = _URL.createObjectURL(file);

                }

            }


            if (typeof $imageUploadField != 'undefined' && all_files.length >= 1) {
                for (var index in all_files) {

                    if (!all_files.hasOwnProperty(index)) {
                        break;
                    }

                    if (isNaN(index)) { // not a number must be a word like length
                        return;
                    } else {

                        var file = all_files[index];
                        var fileReaderBase64 = new FileReader(file);
                        fileReaderBase64.readAsDataURL(file);
                        var $cg_upload_form_container = $('#cg_upload_form_container.cg_upload_form_container_shortcode_form');

                        if(!$cg_upload_form_container.find('.cg_form_div_image_upload.cg_form_div_error').length){

                            $cg_upload_form_container.find('.cg_form_div_image_upload_preview:eq( '+index+' )').append(
                                $(
                                    '<div class="cg_form_div_image_upload_preview_div_container cg_form_div_skeleton_box">' +
                                    '</div>'
                                ).attr('id', 'cg_form_div_image_upload_preview_div_container' + index)
                            );

                            cgJsClass.gallery.uploadStatic.functions.cgPreviewOnloadStatic(fileReaderBase64, index, $cg_upload_form_container);
                        }else{
                            $cg_upload_form_container.find('.cg_form_div_image_upload_preview').addClass('cg_hide');
                        }

                    }
                }
            }


        }

        //var check = 1;
}