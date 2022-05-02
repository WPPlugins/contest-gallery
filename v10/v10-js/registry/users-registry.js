jQuery(document).ready(function($){

    // Scroll Function here
    var cgGoTo = function($field) {
        $('html, body').animate({
			scrollTop: $field.offset().top - 40+'px'
        }, 'fast');
        return this; // for chaining...
    };

    if( typeof cgRecaptchaCallbackRegistryFormRendered == 'undefined' || !cgRecaptchaCallbackRegistryFormRendered){
    	// remove so empty not visible input not there and will be not validated
		$(".cg_recaptcha_reg_form").closest('.cg_form_div').remove();
	}

    // Scroll Function here --- ENDE

		  $("#cg_user_registry_div").show();  // Document is ready
		  
		  // Objekt wird so festgelegt um später angezielt zu werden
		  var $mail = $(".cg_user_registry_instant_mail_check");

		$(".cg_main-mail").keyup(function() {
			 // Man könnte hier auch direkt die objektschreibweise $(".cg_main-mail") anwenden
			$mail.val( this.value );
		});

    /*I am not a robot captcha here*/

    // Prüfen der Wordpress Session id
    var check = $("#cg_user_registry_form #cg_check").val();
    $("#cg_user_registry_form #cg_captcha_not_a_robot_registry_field > div").prepend("<input type='checkbox' id='cg_"+check+"_registry' >");


	var cgCheckFields = function (e, $field, submit) {

		var $form = $field.closest('form');

		if(submit){
			$field.addClass('cg_form_validated');
		}

			//alert(cg_main_mail);
    $form.find('.cg_form_div').removeClass('cg_form_div_error');
    $form.find('.cg_input_error').addClass('cg_hide').empty();

	var check = 0;
	
		if($form.find('.cg_recaptcha_not_valid_reg_form_error').length>=1){
			var cg_language_pleaseConfirm = $("#cg_user_registry_div_messages #cg_language_pleaseConfirm").val();
			$form.find('.cg_recaptcha_not_valid_reg_form_error').text(cg_language_pleaseConfirm).removeClass('cg_hide');
			$form.find('.cg_recaptcha_not_valid_reg_form_error').closest('.cg_form_div').addClass('cg_form_div_error');
        check = 1;
        e.preventDefault();
    }


//  var emailRegex = /^([\w-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$/;   
  
  // new regEx RFC 5322
  var emailRegex = /^[a-zA-Z0-9_!#$%&’*+/=?`{|}~^.-]+@[a-zA-Z0-9.-]+$/;
  
		$form.find( ".cg_check_f_checkbox" ).each(function( i ) {

              var checkIfNeed = $( this ).parent().find(".cg_form_required").val();

              if(checkIfNeed=='1'){

                  //	alert(2);
                  if(!$(this).prop('checked')){
                      // alert('cf 1');
                      //$( this ).parent().find('.cg_input_error p').remove();
					var cg_check_agreement = $("#cg_user_registry_div_messages #cg_check_agreement").val();
                      //alert(cg_check_agreement);
                      $( this ).closest('.cg_form_div').find('.cg_input_error').removeClass('cg_hide').append(cg_check_agreement);
                      check = 1;
                      $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                      e.preventDefault();
                  }

              }

		  }); 

		$form.find( ".cg-main-mail" ).each(function( i ) {
		  
			  var cg_main_mail = $(this).val();			  

			 var realsize = $( this ).val().length;
			 
				 
				if(realsize == 0){		  
				   $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+$('#cg_language_PleaseFillOut').val()+'');
				   check = 1;
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
				   e.preventDefault();			  
				}	

				if(realsize > 0){
						if (!emailRegex.test(cg_main_mail)){
						 // $( this ).parent().find('.cg_input_error p').remove();
					var cg_check_email_upload = $("#cg_check_email_upload").val();
						  $( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_check_email_upload);
						  check = 1;
                            $(this).closest('.cg_form_div').addClass('cg_form_div_error');
						  e.preventDefault();
					  }
			    }				 

		  }); 
		  
// Validate Emailadress --- ENDE

		// Validiere please confirm

		// Check captcha I am not a robot
		if($form.find( "#cg_captcha_not_a_robot_registry_field  input[type='checkbox']" ).length >= 1 && $form.find( "#cg_captcha_not_a_robot_registry_field  input[type='checkbox']" ).is(':checked')===false){
			e.preventDefault();
			var cg_language_pleaseConfirm = $("#cg_user_registry_div_messages #cg_language_pleaseConfirm").val();
			$form.find("#cg_captcha_not_a_robot_registry_field").find('.cg_input_error').removeClass('cg_hide').text(cg_language_pleaseConfirm);

		}

    // Validiere please confirm --- ENDE


		$form.find( ".cg-main-user-name" ).each(function( i ) {
			
			var cg_main_user_name = $(this).val();
			
			var cg_Real_Size = $( this ).val().length;
			var cg_Min_Char = $( this ).parent().find(".cg_Min_Char").val();
			var cg_Max_Char = $( this ).parent().find(".cg_Max_Char").val();

			var cg_min_characters_text = $("#cg_user_registry_div_messages #cg_min_characters_text").val();
			var cg_max_characters_text = $("#cg_user_registry_div_messages #cg_max_characters_text").val();
		 
				 
				 if(cg_Real_Size == 0){
				  
				   $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+$('#cg_language_PleaseFillOut').val()+'');
					check = 1;
                     $(this).closest('.cg_form_div').addClass('cg_form_div_error');
				   e.preventDefault();
				  
				}
				 
		 		else if (cg_Real_Size<cg_Min_Char){
			 
					// $( this ).parent().find('.cg_input_error p').remove();

					 $( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_min_characters_text+': '+cg_Min_Char);
					 
					check = 1;
                     $(this).closest('.cg_form_div').addClass('cg_form_div_error');
					e.preventDefault();
						
				}						
				
				else if (cg_Real_Size>cg_Max_Char) {
			 
				//	$( this ).parent().find('.cg_input_error p').remove();	

					$( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_max_characters_text+': '+cg_Max_Char);
					 
					check = 1;
                     $(this).closest('.cg_form_div').addClass('cg_form_div_error');
					e.preventDefault();
						
				}
				
				else{
					
					
				}
				 
		});

		$form.find( ".cg-main-nick-name" ).each(function( i ) {

			var cg_main_nick_name = $(this).val();

			var cg_Real_Size = $( this ).val().length;
			var cg_Min_Char = $( this ).parent().find(".cg_Min_Char").val();
			var cg_Max_Char = $( this ).parent().find(".cg_Max_Char").val();

			var cg_min_characters_text = $("#cg_user_registry_div_messages #cg_min_characters_text").val();
			var cg_max_characters_text = $("#cg_user_registry_div_messages #cg_max_characters_text").val();

			if(cg_Real_Size == 0){

				$( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+$('#cg_language_PleaseFillOut').val()+'');
				check = 1;
				$(this).closest('.cg_form_div').addClass('cg_form_div_error');
				e.preventDefault();

			}

			else if (cg_Real_Size<cg_Min_Char){

				// $( this ).parent().find('.cg_input_error p').remove();

				$( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_min_characters_text+': '+cg_Min_Char);

				check = 1;
				$(this).closest('.cg_form_div').addClass('cg_form_div_error');
				e.preventDefault();

			}

			else if (cg_Real_Size>cg_Max_Char) {

				//	$( this ).parent().find('.cg_input_error p').remove();

				$( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_max_characters_text+': '+cg_Max_Char);

				check = 1;
				$(this).closest('.cg_form_div').addClass('cg_form_div_error');
				e.preventDefault();

			}

			else{


			}

		   });
		   

		$form.find( ".cg-user-comment-field" ).each(function( i ) {
		 
				var cg_Real_Size = $( this ).val().length;
				var cg_Min_Char = $( this ).parent().find(".cg_Min_Char").val();
				var cg_Max_Char = $( this ).parent().find(".cg_Max_Char").val();		 
			 
			var cg_min_characters_text = $("#cg_user_registry_div_messages #cg_min_characters_text").val();
			var cg_max_characters_text = $("#cg_user_registry_div_messages #cg_max_characters_text").val();
				
				 var checkIfNeed = $( this ).parent().find(".cg_form_required").val();

				 if(checkIfNeed=='1'){

					if(cg_Real_Size == 0){
					   $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+$('#cg_language_PleaseFillOut').val()+'');
					   check = 1;
                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');
					   e.preventDefault();
					}

					else if (cg_Real_Size<cg_Min_Char) {

						// $( this ).parent().find('.cg_input_error p').remove();

						 $( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_min_characters_text+': '+cg_Min_Char);

						check = 1;
                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');
						e.preventDefault();

					}

					else if (cg_Real_Size>cg_Max_Char) {

					//	$( this ).parent().find('.cg_input_error p').remove();

						$( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_max_characters_text+': '+cg_Max_Char);

						check = 1;
                        $(this).closest('.cg_form_div').addClass('cg_form_div_error');
						e.preventDefault();

					}

					else{

					}

				 }else{

				 	if(cg_Min_Char && cg_Real_Size>=1){

                        if (cg_Real_Size<cg_Min_Char) {

                            // $( this ).parent().find('.cg_input_error p').remove();

                            $( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_min_characters_text+': '+cg_Min_Char);

                            check = 1;
                            $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                            e.preventDefault();

                        }

					}

                    if(cg_Min_Char && cg_Real_Size>=1){

                         if (cg_Real_Size>cg_Max_Char) {

                             //	$( this ).parent().find('.cg_input_error p').remove();

                             $( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_max_characters_text+': '+cg_Max_Char);

                             check = 1;
                             $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                             e.preventDefault();

                         }

                     }

				 }

		   });


		// Überprüfen ob leeres select field gewählt wurde

		$form.find( ".cg-user-select-field" ).each(function( i ) {
			// $(this).attr( "width", "200px" );

			var checkIfNeed = $( this ).parent().find(".cg_form_required").val();
			var cg_language_youHaveNotSelected = $("#cg_user_registry_div_messages #cg_language_youHaveNotSelected").val();

			if (checkIfNeed == '1') {

				$(this).val();

				if ($(this).val()=='') {

					$( this ).parent().find('.cg_input_error').removeClass('cg_hide').empty();
					$( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+cg_language_youHaveNotSelected+'');

					$(this).closest('.cg_form_div').addClass('cg_form_div_error');

					e.preventDefault();

				}

			}

		});
		   
		$form.find( ".cg-user-text-field,.cg-wpfn,.cg-wpln" ).each(function( i ) {
		 	
			var cg_Real_Size = $( this ).val().length;
			var cg_Min_Char = $( this ).parent().find(".cg_Min_Char").val();
			var cg_Max_Char = $( this ).parent().find(".cg_Max_Char").val();		 
		 
			var cg_min_characters_text = $("#cg_user_registry_div_messages #cg_min_characters_text").val();
			var cg_max_characters_text = $("#cg_user_registry_div_messages #cg_max_characters_text").val();

			var checkIfNeed = $( this ).parent().find(".cg_form_required").val();
			 
			 if(checkIfNeed=='1'){				 
				 
				if(cg_Real_Size == 0){
				   $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+$('#cg_language_PleaseFillOut').val()+'');
				   check = 1;
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
				   e.preventDefault();			  
				}

				else if (cg_Real_Size<cg_Min_Char) {			 
			 
					// $( this ).parent().find('.cg_input_error p').remove();

					 $( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_min_characters_text+': '+cg_Min_Char);
					 
					check = 1;
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
					e.preventDefault();
						
				}					
				
				else if (cg_Real_Size>cg_Max_Char) {		 
			 
					//$( this ).parent().find('.cg_input_error p').remove();	

					$( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_max_characters_text+': '+cg_Max_Char);
					 
					check = 1;
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
					e.preventDefault();
						
				}
				
				else{
										
				}

			 }else{

                 if(cg_Min_Char && cg_Real_Size>=1){

                     if (cg_Real_Size<cg_Min_Char) {

                         // $( this ).parent().find('.cg_input_error p').remove();

                         $( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_min_characters_text+': '+cg_Min_Char);

                         check = 1;
                         $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                         e.preventDefault();

                     }

                 }

                 if(cg_Min_Char && cg_Real_Size>=1){

                     if (cg_Real_Size>cg_Max_Char) {

                         //$( this ).parent().find('.cg_input_error p').remove();

                         $( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_max_characters_text+': '+cg_Max_Char);

                         check = 1;
                         $(this).closest('.cg_form_div').addClass('cg_form_div_error');
                         e.preventDefault();

                     }

                 }

             }
		 
		   });

		$form.find( ".cg-profile-image" ).each(function( i ) {

			var filename = $( this ).val().split('\\').pop();
			var checkIfNeed = $( this ).parent().find(".cg_form_required").val();

			 if(checkIfNeed=='1' && filename == 0){

				   $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+$('#cg_language_ChooseYourImage').val()+'');
				   check = 1;
					$(this).closest('.cg_form_div').addClass('cg_form_div_error');
				   e.preventDefault();

			 }else{

			 	if($( this ).get(0).files.length){
				 var fileType = $( this ).get(0).files[0].type;
				 var fileTypeEndingString = filename.split('.')[filename.split('.').length - 1].toLowerCase();
				 var allowedFileEndings = ['jpg', 'jpeg', 'gif', 'png'];

				 if ((fileType != 'image/jpeg' && fileType != 'image/png' && fileType != 'image/gif') || allowedFileEndings.indexOf(fileTypeEndingString) == -1) {
					 $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+$('#cg_language_ThisFileTypeIsNotAllowed').val()+'');
					 $(this).closest('.cg_form_div').addClass('cg_form_div_error');
					 e.preventDefault();
				 }

				 var sizePic = $( this ).get(0).files[0].size;
				 //Umwandeln in MegaByte
				 sizePic = sizePic / 1000000;

				 if (sizePic>2) {
					 $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text($('#cg_language_TheFileYouChoosedIsToBigMaxAllowedSize').val()+': 2MB');
					 $(this).closest('.cg_form_div').addClass('cg_form_div_error');
					 e.preventDefault();
				 }

             }

             }

		});


// Passwort Felder überprüfen	
		
		var pw_count = 0;
		
		var cg_password_1='';
		var cg_password_2='';
		
		$form.find( "[class*=cg-password]" ).each(function( i ) {
		//	alert(4);
		pw_count++;
			
		 //Überprüfen ob passwort oder password confirm typ ist		 
		 var cg_password_type = $(this).attr("class");
		 
		 if(pw_count==1){
			  cg_password_1 = $( this ).val();
		 }
		 
		 if(pw_count==2){
			  cg_password_2 = $( this ).val();
		 }	
			
		var cg_Real_Size = $( this ).val().length;
		var cg_Min_Char = $( this ).parent().find(".cg_Min_Char").val();
		var cg_Max_Char = $( this ).parent().find(".cg_Max_Char").val();	
		 
		 var cg_Real_Size = $( this ).val().length;		

			var cg_min_characters_text = $("#cg_user_registry_div_messages #cg_min_characters_text").val();
			var cg_max_characters_text = $("#cg_user_registry_div_messages #cg_max_characters_text").val();
		 
				
				if(cg_Real_Size==0){					
					
				  $( this ).parent().find('.cg_input_error').removeClass('cg_hide').text(''+$('#cg_language_PleaseFillOut').val()+'');
				   check = 1;
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
				   e.preventDefault();					
					
				}


		 		else if (cg_Real_Size<cg_Min_Char) {
		 
				// $( this ).parent().find('.cg_input_error p').remove();			
				 //alert(1);
				 $( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_min_characters_text+': '+cg_Min_Char);

				// alert("check: "+check);
				check = 1;
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
				 e.preventDefault();
				
				}
						
				else if (cg_Real_Size>cg_Max_Char) {
				
				//alert(2);
				
				
				// $( this ).parent().find('.cg_input_error p').remove();			
				 
				 $( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_max_characters_text+': '+cg_Max_Char);
				 
				// alert("check: "+check);
				check = 1;
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
				 e.preventDefault();

				}
				else{
					
				}				
				
				//alert(pw_count);
				if(pw_count==2){
					//alert("pw1 "+cg_password_1);
					//alert("pw2 "+cg_password_2);
					if(cg_password_1!=cg_password_2){check = 1; e.preventDefault();
					if(submit){
						alert($("#cg_user_registry_div_messages #cg_language_PasswordsDoNotMatch").val());
					}
					}
				}			
			
			 });

		if(check==1 && submit){
			if(!$form.closest('.mainCGdivUploadFormAjax').length){
				cgGoTo($form.find(".cg_form_div_error"));
			}
		}
		   
		// AJAX Action
		if(check==0 && submit){
		//	e.preventDefault();
			
			$("#cg_registry_message").empty();

/*		var cg_check = $("#cg_user_registry_form #cg_check").val();
			
			var cg_main_mail = $( ".cg-main-mail" ).val();
			var cg_main_user_name = $( ".cg-main-user-name" ).val();
			var cg_gallery_id_registry = $( "#cg_gallery_id_registry" ).val();*/

			contGallSubmitLoaderShow($, $('#cg_users_registry_check'));// in this case submit button has to be taken!!

			var formPostData = new FormData($form.get(0));

			formPostData.append('cg-main-mail',$form.find( ".cg-main-mail" ).val());
			formPostData.append('cg-main-user-name',$form.find( ".cg-main-user-name" ).val());
			formPostData.append('cg-main-nick-name',$form.find( ".cg-main-nick-name" ).val());

			$("#cg_check_mail_name_value").val(1);// create an error. It has to be 0 so form can be submitted.

			$.ajax({
				url : post_cg_registry_wordpress_ajax_script_function_name.cg_registry_ajax_url,
				method: 'post',
				data: formPostData,
				dataType: null,
				contentType: false,
				processData: false,
				async: false,	// Ganz wichtig! Führt die Operation live aus. Nicht asynchron!
			}).done(function (response) {

				var parser = new DOMParser();
				var parsedHtml = parser.parseFromString(response, 'text/html');
				parsedHtml = jQuery(parsedHtml);

				var $scriptDataCgProcessing = parsedHtml.find('script[data-cg-processing="true"]');

				// else, then login data must be uncorrect
				if($scriptDataCgProcessing.length){
					e.preventDefault();
					$scriptDataCgProcessing.each(function () {
						var script = jQuery(this).html();
						eval(script);
					});
					cgCheckRegistryResult(e,$field);
				}else{// normally script[data-cg-processing="true"] will be always provided
					e.preventDefault();
					contGallSubmitLoaderHide($,$('#cg_users_registry_check'),$('#cg_users_registry_check_submit_language').val());
				}

			}).fail(function(xhr, status, error) {

				e.preventDefault();// preventDefault before go to!!!
				contGallSubmitLoaderHide($,$('#cg_users_registry_check'),$('#cg_users_registry_check_submit_language').val());

            	var test = 1;


			}).always(function() {

                var test = 1;

            });

			}

		}

		var cgCheckRegistryResult = function(){

			var cg_check_mail_name_value = $("#cg_check_mail_name_value").val();// Beim Ajax request wird eine 1 gesetzt wenn Name oder E-Mail schon existieren

			if(cg_check_mail_name_value==1){
				contGallSubmitLoaderHide($,$('#cg_users_registry_check'),$('#cg_users_registry_check_submit_language').val());
				$("#cg_check_mail_name_value").val(0);
			}else{
				// user is registered and page will be reloaded from ajax!
			}

		}

	$(document).on('input change', '.cg_registry_form_field', function (e) {

		var $field = $(this);

		var elementVal = $field.val();

		var regexEmoticons = /(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/g;// this regex works better!!!

		if(regexEmoticons.test(elementVal)){
			$field.val(elementVal.replace(regexEmoticons, ''));
			return;
		}

		if ($field.closest('form').hasClass('cg_form_validated')) {
			cgCheckFields(e, $field);
		}

	});

	$(document).on('submit', '#cg_user_registry_form', function (e) {

		cgCheckFields(e, $(this), true);

	});

	$(document).on('click', '.cgRegistryFormButtonGallery', function(e){
		var $mainCGdiv = $(this).closest('.mainCGdiv');
		if($mainCGdiv.length || $(this).hasClass('cgRegistryFormButtonAjaxForm')){

			if(cgJsClass.gallery.vars.openedUploadFormGalleryId){
				var gid = cgJsClass.gallery.vars.openedUploadFormGalleryId;
				cgJsClass.gallery.upload.functions.close(gid,true);
			}

			cgOpenUploadForm($,$(this));

			// in case that registered just now and open registration again!
/*			if(cgJsClass.gallery.vars.openedUploadFormGalleryId){ // in the moment seems that should not be done, confirmation text will be always visible. Seems to be best behaviour.
				var gid = cgJsClass.gallery.vars.openedUploadFormGalleryId;
				cgJsData[gid].vars.mainCGdivUploadForm.find('#cg_user_registry_form').removeClass('cg_hide');
				cgJsData[gid].vars.mainCGdivUploadForm.find('.mainCGdivUploadFormAjaxRegistryButtonDivider').removeClass('cg_hide');
				cgJsData[gid].vars.mainCGdivUploadForm.find('.cgLoginFormButton').removeClass('cg_hide');
				cgJsData[gid].vars.mainCGdivUploadForm.find('.cgConfirmationTextAfterRegistry').addClass('cg_hide');
			}*/

		}
	});

});