jQuery(document).ready(function($){

	// Uploading files
	//var file_frame;
	//var wp_media_post_id = wp.media.model.settings.post.id; // Store the old id
	var cg_media_uploader_set_to_post_id = 0; // Set this

	  jQuery(document).on('click', '.cg_upload_wp_images_button', function( event ){

	var file_frame;
		event.preventDefault();

		// If the media frame already exists, reopen it.
		if ( file_frame ) {
		  // Set the post ID to what we want
		  file_frame.uploader.uploader.param( 'post_id', cg_media_uploader_set_to_post_id );
		  // Open frame
		  file_frame.open();
            try {// do it here for sure, file_frame.open has to be done before
          //      wp.media.frame.content.get('gallery').collection.props.set({ignore: (+ new Date())});// <<< old code, reload, because images might be deleted (or added) from storage
                //https://wordpress.stackexchange.com/questions/325886/update-media-library-attachments
                // this forces a refresh of the content
                wp.media.frame.content.get().collection._requery(true);
                // optional: reset selection
                wp.media.frame.content.get().options.selection.reset();
            } catch(e) {
                console.log(e);
            }
            return;
		} else {
		  // Set the wp.media post id so the uploader grabs the ID we want when initialised
		  wp.media.model.settings.post.id = cg_media_uploader_set_to_post_id;
		}

		// Create the media frame.
		file_frame = wp.media.frames.file_frame = wp.media({
		  title: jQuery( this ).data( 'uploader_title' ),
		  button: {
			text: jQuery( this ).data( 'uploader_button_text' ),
		  },
		  multiple: true  // Set to true to allow multiple files to be selected
		});

		// When an image is selected, run a callback.
		file_frame.on( 'select', function() { // alert(2);
		  // We set multiple to false so only get one image from the uploader
		  attachment = file_frame.state().get('selection').toJSON();

		cgMediaUploadGallery(attachment);
		
			//$("#cg_wp_upload_ids").append("<input class='cg_wp_upload_id' value="+attachment.id+" />");	

		});

		// Finally, open the modal
		file_frame.open();
          try {// do it here for sure, file_frame.open has to be done before
    //          wp.media.frame.content.get('gallery').collection.props.set({ignore: (+ new Date())});// <<< old code, reload, because images might be deleted (or added) from storage
              //https://wordpress.stackexchange.com/questions/325886/update-media-library-attachments
              // this forces a refresh of the content
              wp.media.frame.content.get().collection._requery(true);
              // optional: reset selection
              wp.media.frame.content.get().options.selection.reset();
          } catch(e) {
              console.log(e);
          }

          // have to be done because of possible wordpress media library bug
          setTimeout(function (){
              $('.button.load-more').removeClass('hidden');
              $('.load-more-jump').removeClass('hidden');
          },3000);

      });
	  
	  // Restore the main ID when the add media button is pressed
	//  jQuery('a.add_media').on('click', function() {
		//wp.media.model.settings.post.id = wp_media_post_id;
	//	alert(wp_media_post_id);
	//  });
	
	/*	   $(document).on('click', '.media-modal-close', function(e){
		   
			
var file_frame;

return false;	

});*/
	
	function cgMediaUploadGallery(attachment){
	//	console.log('upload');
		var cg_gallery_id = $("#cg_gallery_id").val();
		var cg_admin_url = $("#cg_admin_url").val();
		
		$("#cg_uploading_count").css("display","none");
		
		 if(attachment.length==0){return false;}
		 
		 $("#cg_uploading_gif").css("display","block");
		 $("#cg_uploading_div").css("display","block");
		 $("#cgAddImagesWpUploader").css("display","none");

		 var i = 0;
		 var attachmentIds = [];
		 while (i < attachment.length){
			attachmentIds.push(attachment[i].id);
			i++;
		 }

        jQuery.ajax({
            url : cg_admin_url+"admin-ajax.php",
            type : 'post',
            data : {
                action : 'cg_check_wp_admin_upload_v10',
                action1 : attachmentIds,
                action2 : cg_gallery_id
            },
        }).done(function(response) {

            $("#cgAddImagesWpUploader").css("display","block");
            var gid = $('#cgBackendGalleryId').val();
            $('#cgOrderSelect #cg_date_desc').prop('selected',true);
            localStorage.setItem('cgOrder_BG_'+gid, $('#cgOrderSelect').val());
            var $cgSearchInput = $('#cgSearchInput');
            $cgSearchInput.val('');
            $cgSearchInput.removeClass('cg_searched_value');
            localStorage.setItem('cgSearch_BG_'+gid, $cgSearchInput.val());

            if($('#cgStepsNavigationTop .cg_step').length){// reset start value to 0 then here!
                $('#cgStartValue').val(0);// input field for start value
                localStorage.setItem('cgStart_BG_'+gid, 0);
            }

            $('#cgViewControl').find('.cg_image_checkbox').removeClass('cg_active');
            $('#cgSearchInputClose').addClass('cg_hide');
            $('#cgSearchInputButton').addClass('cg_hide');
            $('#cgShowOnlyWinnersCheckbox').removeClass('cg_searched_value_checkbox').prop('checked',false);

            // to go simply sure that nothing will be deleted!!!
            $('#cgGalleryForm').find('.cg_delete').remove();

            var isImagesAdded = false;

            if(response.indexOf('cg-images-added')!=-1){
                isImagesAdded = true;
            }

            cgJsClassAdmin.gallery.functions.load($,true,null, isImagesAdded);

            /*            jQuery("#cg_wp_upload_div").html( response );

                        if (window.location.href.indexOf("wpmadd=true") >= 0){
                            location.reload(true);
                        }
                        else{

                            var reloadUrl = window.location.href;

                            if (reloadUrl.indexOf("#img") >= 0){
                                reloadUrl = reloadUrl.replace('#img','');
                            }
                            if (reloadUrl.indexOf("cg_copy") >= 0){
                                reloadUrl = reloadUrl.replace(/cg_copy/gi,'cg_do_nothing');
                                reloadUrl = reloadUrl.replace('index.php&','index.php&option_id='+cg_gallery_id+'&');
                            }

                            reloadUrl = reloadUrl.replace('&step','&cg_reload');
                            reloadUrl = reloadUrl.replace('&start','&cg_reload');
                            reloadUrl = reloadUrl+"&wpmadd=true";

                            window.location.href = reloadUrl;
                            location.reload(true);

                        }*/

        }).fail(function(xhr, status, error) {

            console.log(xhr);
            console.log(status);
            console.log(error);

        }).always(function() {

        });


	}


});