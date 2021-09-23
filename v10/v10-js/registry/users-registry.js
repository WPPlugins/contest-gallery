jQuery(document).ready(function($){

    // Scroll Function here

    var cgGoTo = function($field) {
		$('html, body').animate({
			scrollTop: $field.offset().top - 40+'px'
		}, 'fast');
		return this; // for chaining...
	};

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
    $("#cg_user_registry_form #cg_captcha_not_a_robot_registry_field").prepend("<input type='checkbox' id='cg_"+check+"_registry' >");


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
					var cg_check_email_upload = $("#cg_check_email_upload_for_login").val();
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
			$form.find("#cg_user_registry_div_messages #cg_captcha_not_a_robot_registry_field").find('.cg_input_error').removeClass('cg_hide').text(cg_language_pleaseConfirm);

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


		$form.find( ".cg-user-text-field" ).each(function( i ) {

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
			cgGoTo($form.find(".cg_form_div_error"));
		}


		// AJAX Action
		if(check==0 && submit){
			//	e.preventDefault();

			$("#cg_registry_message").empty();

			var cg_check = $("#cg_user_registry_form #cg_check").val();

			var cg_main_mail = $( ".cg-main-mail" ).val();
			var cg_main_user_name = $( ".cg-main-user-name" ).val();
			var cg_gallery_id_registry = $( "#cg_gallery_id_registry" ).val();

			contGallSubmitLoaderShow($, $('#cg_users_registry_check'));// in this case submit button has to be taken!!

			//e.preventDefault();
			jQuery.ajax({
				//url : cg_site_url+"/wp-admin/admin-ajax.php",
				url : post_cg_registry_wordpress_ajax_script_function_name.cg_registry_ajax_url,
				type : 'post',
				data : {
					action : 'post_cg_registry',
					action1 : cg_main_mail,
					action2 : cg_main_user_name,
					action3 : cg_check,
					gid : cg_gallery_id_registry
				},
				async: false,	// Ganz wichtig! Führt die Operation live aus. Nicht asynchron!
			}).done(function(response) {

				var script = jQuery(response).text();
				eval(script);

			}).fail(function(xhr, status, error) {

				var test = 1;

			}).always(function() {

				var test = 1;

			});

			var cg_check_mail_name_value = $("#cg_check_mail_name_value").val();// Beim Ajax request wird eine 1 gesetzt wenn Name oder E-Mail schon existieren
			//alert(cg_check_mail_name_value);

			if(cg_check_mail_name_value==1){
				contGallSubmitLoaderHide($,$('#cg_users_registry_check'),$('#cg_users_registry_check_submit_language').val());
				e.preventDefault();
				$("#cg_check_mail_name_value").val(0);
			}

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



});