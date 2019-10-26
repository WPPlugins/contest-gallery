<?php

?>
    <script>

     //   console.log('here');
      //  console.log(typeof cgJsClass.gallery.language);

        var addLanguage = true;

        if(typeof cgJsClass.gallery.language != 'undefined'){
            if(typeof cgJsClass.gallery.language == 'object'){
                if(Object.keys(cgJsClass.gallery.language).length > 0){
                    addLanguage = false;
                }
            }
        }

        if(addLanguage){
            cgJsClass.gallery.language = {};
            cgJsClass.gallery.language.SortBy = "Sort by";
            cgJsClass.gallery.language.Comments = "Comments";
            cgJsClass.gallery.language.VoteFirst = "Vote first";
            cgJsClass.gallery.language.ThumbView = "Thumb view";
            cgJsClass.gallery.language.HeightView = "Height view";
            cgJsClass.gallery.language.RowView = "Row view";
            cgJsClass.gallery.language.RandomSortSorting = "Random";
            cgJsClass.gallery.language.DateDescend = "Date descend";
            cgJsClass.gallery.language.DateAscend = "Date ascend";
            cgJsClass.gallery.language.CommentsDescend = "Comments descend";
            cgJsClass.gallery.language.CommentsAscend = "Comments ascend";
            cgJsClass.gallery.language.RatingDescend = "Rating descend";
            cgJsClass.gallery.language.RatingAscend = "Rating ascend";
            cgJsClass.gallery.language.FullSize = "Full size";
            cgJsClass.gallery.language.PictureComments = "Picture comments";
            cgJsClass.gallery.language.YourComment = "Your comment";
            cgJsClass.gallery.language.Name = "Name";
            cgJsClass.gallery.language.Comment = "Comment";
            cgJsClass.gallery.language.IamNotArobot = "I am not a robot";
            cgJsClass.gallery.language.Send = "Send";
            cgJsClass.gallery.language.TheNameFieldMustContainTwoCharactersOrMore = "The name field must contain two characters or more";
            cgJsClass.gallery.language.TheCommentFieldMustContainThreeCharactersOrMore = "The comment field must contain three characters or more";
            cgJsClass.gallery.language.PlzCheckTheCheckboxToProveThatYouAreNotArobot = "Plz check the checkbox to prove that you are not a robot";
            cgJsClass.gallery.language.ThankYouForYourComment = "Thank you for your comment";
            cgJsClass.gallery.language.YouHaveAlreadyVotedThisPicture = "You have already voted for this picture";
            cgJsClass.gallery.language.AllVotesUsed = "You have already used all your votes";
            cgJsClass.gallery.language.OnlyRegisteredUsersCanVote = "Only registered users are allowed to vote";
            cgJsClass.gallery.language.BackToGallery = "Back to gallery";
            cgJsClass.gallery.language.ThisFileTypeIsNotAllowed = "This file type is not allowed";
            cgJsClass.gallery.language.TheFileYouChoosedIsToBigMaxAllowedSize = "The selected file is too large, max allowed size";
            cgJsClass.gallery.language.TheResolutionOfThisPicIs = "The resolution of this image is";

            cgJsClass.gallery.language.BulkUploadQuantityIs = "Maximum number of images for one upload is";
            cgJsClass.gallery.language.BulkUploadLowQuantityIs = "Minimum number of images for one upload is";

            cgJsClass.gallery.language.MaximumAllowedResolutionForJPGsIs = "Maximum allowed resolution for JPG is";
            cgJsClass.gallery.language.MaximumAllowedWidthForJPGsIs = "Maximum allowed width for JPG is";
            cgJsClass.gallery.language.MaximumAllowedHeightForJPGsIs = "Maximum allowed height for JPG is";

            cgJsClass.gallery.language.MaximumAllowedResolutionForPNGsIs = "Maximum allowed resolution for PNG is";
            cgJsClass.gallery.language.MaximumAllowedWidthForPNGsIs = "Maximum allowed width for PNG is";
            cgJsClass.gallery.language.MaximumAllowedHeightForPNGsIs = "Maximum allowed height for PNG is";

            cgJsClass.gallery.language.MaximumAllowedResolutionForGIFsIs = "Maximum allowed resolution for GIF is";
            cgJsClass.gallery.language.MaximumAllowedWidthForGIFsIs = "Maximum allowed width for GIF is";
            cgJsClass.gallery.language.MaximumAllowedHeightForGIFsIs = "Maximum allowed height for GIF is";

            cgJsClass.gallery.language.YouHaveToCheckThisAgreement = "You have to check this agreement";
            cgJsClass.gallery.language.EmailAdressHasToBeValid = "This email is not valid";
            cgJsClass.gallery.language.MinAmountOfCharacters = "Min amount of characters";
            cgJsClass.gallery.language.MaxAmountOfCharacters = "Max amount of characters";
            cgJsClass.gallery.language.ChooseYourImage = "Select your image";
            cgJsClass.gallery.language.ThePhotoContestIsOver = "The photo contest is over";
            cgJsClass.gallery.language.ShowMeUserInfoOnLeftMouseHold = "Hold left mouse to see user info";

            cgJsClass.gallery.language.ThisMailAlreadyExists = "This email address is already registered";
            cgJsClass.gallery.language.ThisUsernameAlreadyExists = "This username is already taken";

            cgJsClass.gallery.language.UsernameOrEmail = "Username or email";
            cgJsClass.gallery.language.UsernameOrEmailRequired = "Username or email required";

            cgJsClass.gallery.language.UsernameOrEmailDoesNotExist = "Username or email does not exist";

            cgJsClass.gallery.language.Password = "Password";
            cgJsClass.gallery.language.PasswordRequired = "Password required";

            cgJsClass.gallery.language.PasswordIsWrong = "Password is wrong";

            cgJsClass.gallery.language.YouAreAlreadyLoggedIn = "You are already logged in";

            cgJsClass.gallery.language.PleaseFillOut = "Please fill out";

            cgJsClass.gallery.language.PasswordsDoNotMatch = "Passwords do not match";

            cgJsClass.gallery.language.sendUpload = "Upload";
            cgJsClass.gallery.language.sendRegistry = "Register";
            cgJsClass.gallery.language.sendLogin = "Login";

            cgJsClass.gallery.language.pleaseSelect = "Please select";
            cgJsClass.gallery.language.youHaveNotSelected = "You have not selected";

            cgJsClass.gallery.language.pleaseConfirm = "Please confirm";
            cgJsClass.gallery.language.imageIsNotActivated = "Image is not activated";

            cgJsClass.gallery.language.ConfirmationWentWrong = "Your email could not be confirmed.";

            cgJsClass.gallery.language.URLnotValid = "Please enter a valid URL";

            cgJsClass.gallery.language.Other = "Other";


        }


    </script>


<?php




?>