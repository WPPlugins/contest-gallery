jQuery(document).ready(function($){

	var cgGoTo = function($field) {
		$('html, body').animate({
			scrollTop: $field.offset().top - 40+'px'
		}, 'fast');
		return this; // for chaining...
	};

		  $("#cg_user_login_div").show();  // Document is ready

		  // Objekt wird so festgelegt um später angezielt zu werden
		  /*var $mail = $(".cg_user_registry_instant_mail_check");

		$(".cg_main-mail").keyup(function() {
			 // Man könnte hier auch direkt die objektschreibweise $(".cg_main-mail") anwenden
			$mail.val( this.value );
		});*/



$(document).on('click', '#cg_user_login_div #cg_user_login_check', function(e){
	//	e.preventDefault();

    var $form = $(this).closest('form');
    var $field = $(this);

    //alert(cg_main_mail);
    $form.find('.cg_form_div').removeClass('cg_form_div_error');
    $form.find('.cg_input_error').addClass('cg_hide').empty();

	$('#cg_append_login_name_mail_fail').empty();
	$('#cg_append_login_password_fail').empty();

	var check = 0;

	$form.find( "#cg_login_name_mail" ).each(function( i ) {

			var cg_login_name_mail = $(this).val();
			var cg_language_EmailRequired = $("#cg_language_EmailRequired").val();

			if(cg_login_name_mail.length==0){

					$(this).parent().find('#cg_append_login_name_mail_fail').removeClass('cg_hide').append(cg_language_EmailRequired);
					check = 1;
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
					e.preventDefault();
			}else{
				var emailRegex = /^[a-zA-Z0-9_!#$%&’*+/=?`{|}~^.-]+@[a-zA-Z0-9.-]+$/;

				if (!emailRegex.test(cg_login_name_mail)){

					// $( this ).parent().find('.cg_input_error p').remove();
					var cg_check_email_upload = $("#cg_check_email_upload_for_login").val();
					$( this ).parent().find('.cg_input_error').removeClass('cg_hide').append(cg_check_email_upload);

					check = 1;
					$(this).closest('.cg_form_div').addClass('cg_form_div_error');
					e.preventDefault();

				}
			}



	});

	$form.find( "#cg_login_password" ).each(function( i ) {

			var cg_login_password = $(this).val();
			var cg_language_PasswordRequired = $("#cg_language_PasswordRequired").val();

				if(cg_login_password.length==0){

					$(this).parent().find('#cg_append_login_password_fail').removeClass('cg_hide').append(cg_language_PasswordRequired);
					check = 1;
                    $(this).closest('.cg_form_div').addClass('cg_form_div_error');
					e.preventDefault();
				}

		});

		if(check==1){
			cgGoTo($form.find(".cg_form_div_error"));
		}

		// AJAX Action
		if(check==0){

			$("#cg_login_message").empty();

			var cg_check = $("#cg_login_check").val();
			var cg_login_name_mail = $( "#cg_login_name_mail" ).val();
			var cg_login_password = $( "#cg_login_password" ).val();
			var cg_gallery_id_login = $( "#cg_gallery_id_login" ).val();

            var inputValue = $field.val();

            contGallSubmitLoaderShow($,$field);

            //e.preventDefault();
			jQuery.ajax({
				//url : cg_site_url+"/wp-admin/admin-ajax.php",
				url : post_cg_login_wordpress_ajax_script_function_name.cg_login_ajax_url,
				type : 'post',
				data : {
					action : 'post_cg_login',
					action1 : cg_login_name_mail,
					action2 : cg_login_password,
					action3 : cg_check,
					action4 : cg_gallery_id_login
					},
				async: false,	// Ganz wichtig! Führt die Operation live aus. Nicht asynchron!
				}).done(function(response) {

                   // jQuery("#cg_login_message").html( response );
                    //var script = jQuery(response).text();
                    // eval(script);

				var test = 1;

				var parser = new DOMParser();
				var parsedHtml = parser.parseFromString(response, 'text/html');
				parsedHtml = jQuery(parsedHtml);

				$scriptDataCgProcessing = parsedHtml.find('script[data-cg-processing="true"]');

				// else, then login data must be uncorrect
				if($scriptDataCgProcessing.length){

					$scriptDataCgProcessing.each(function () {

						var script = jQuery(this).html();
						eval(script);

					});

				}else{// then login data must be uncorrect
					$("#cg_check_mail_name_value_for_login").val(1);
					$("#cg_append_validation_system_fail").text('Something went wrong during validation code 371. Please contact administrator.').removeClass('cg_hide');
				}

				cgLoginCheck($,e,$field,inputValue);

            }).fail(function(xhr, status, error) {

            	var test = 1;

				$("#cg_check_mail_name_value_for_login").val(1);
				$("#cg_append_validation_system_fail").text('Something went wrong during validation code 373. Please contact administrator.').removeClass('cg_hide');

                }).always(function() {

                var test = 1;

            });

		}

});

function cgLoginCheck($,e,$field,inputValue){

	var cg_check_mail_name_value_for_login = $("#cg_check_mail_name_value_for_login").val();// Wird auf 1 gesetzt wenn Login Daten unkorrekt
	if(cg_check_mail_name_value_for_login==1){
		contGallSubmitLoaderHide($,$field,inputValue);
		$("#cg_check_mail_name_value_for_login").val(0);
		e.preventDefault();// preventDefault before go to!!!
		cgGoTo($('#cg_user_login_div'));
	}
	// else then must be success and page reload from ajax

}


});