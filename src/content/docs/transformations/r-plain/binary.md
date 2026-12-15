---
title: Using Binary Files
lastUpdated: 2026-11-30
description: 'An R transformation can use pre-computed models of your data''s behavior, for predictions among other uses.'
slug: 'transformations/r-plain/binary'
redirect_from:
    - /manipulation/transformations/r/binary/
    - /transformations/r/binary/

---



Inside an R transformation, pre-computed models can be used. These models of your data behaviour are great for predictions, among other things.
The following are some of the reasons for using a pre-computed model inside an R transformation:

- Too many resources are required to compute the model, memory-wise and time-wise, and it is therefore impractical to compute it inside a (daily) business transformation.
- The model requires manual action; either its creation requires specially treated data (cleaned and validated),
or, you want to verify the results before using them in production.
- The model is provided by a 3rd party.

In either case, it is possible to use a pre-computed model in an R transformation using standard R `save()` and `load()` functions. 
You can also [download a sample package](/transformations/r-plain/data.zip) 
for [local development](/transformations/r-plain/#development-tutorial). 

## Prepare
To show you how it works, let's use an example in which we have a `cashier-data` table with the following data 
([full table](/transformations/r-plain/cashier-data.csv)):

| number_of_items  |  time_spent_in_shop   |  ...  |
|------------------|-----------------------|-------|
|  11              |  452                  |       |
|  27              |  3006                 |       |
|  110             |  7456                 |       |
|  ...             |                       |       |
 
The table contains some observed values of customers who visited the shop. Now, let's find out how much time 
a customer with 40 items in their basket will spend in the shop. Create another table (`cashier-data-predict`) like the following one ([full table](/transformations/r-plain/cashier-data-predict.csv)):

| number_of_items  |
|------------------|
|  40              |
|  ...             |

Only the second table will be used in the actual R transformation. Upload that table to your **Storage**. 


## Step 1 - Create Model

First, it is necessary to get a file with the R model. To create and save a very simple model, use a script similar to the following one. 
It is supposed to be executed **outside Keboola**, for example, on your local machine.

```r
data <- read.csv("cashier-data.csv")
lm <- lm(time_spent_in_shop ~ number_of_items, data)
save(lm, file = "time_model.rda")
```

After executing the script, you get the `time_model.rda` binary file with a very simple model of dependency 
of the **time_spent_in_shop** column on the **number_of_items** column in the data 
([cashier-data.csv](/transformations/r-plain/cashier-data.csv)):
 
## Step 2 - Save Model to Keboola

The second step is to save the model file to Keboola. For that, go to [**Storage → Files**](/storage/files/#upload-a-file) and upload the obtained file (`time_model.rda`); 
it should be marked as *permanent* and a tag must be assigned to it.

In this example, we decided to give the file the tag `predictionModel`.

## Step 3 - Create R Transformation

Finally, write the actual transformation. Create an R transformation, set the input and output mapping, 
and add the (`predictionModel`) tag to select stored files: click **New File Input** and enter the tag in **Tags**.

![Screenshot - An R transformation with New File Input marked](/transformations/r-plain/new-file-input.png)

<!-- Checked 2026-11-30 in the UI of the screenshot project: New File Input opens a dialog with the choice Tags (load all files matching the given tags and filters) or Files (specific files by their Storage ID), then Tags, Created and Maximum Loaded Files, and the button Add File Input. -->
**Important:** In the transformation, you reference only the file tag, not the actual uploaded file. 
The rules for transforming a tag to a file are as follows: 

<!-- Checked 2026-12-09: keboola/input-mapping (src/File/Options/RewrittenInputFileOptions.php) loads every file that matches the tags and caps the count only when `limit` (Maximum Loaded Files) is set; it has no latest-file-only rule. The older rules (one file, the latest per tag) were replaced. Also in keboola/input-mapping: with no limit the Storage API client lists at most 100 files (ListFilesOptions default); its test DownloadFilesTest::testReadFilesLimit loads only the newer of two files when the limit is 1; a tag with no matching file loads nothing and raises no error; files land in in/files/ as <file ID>_<file name> (Local::getFileDestinationPath). VERIFY(Nikita): the value the UI puts in Maximum Loaded Files by default. -->
- Every file in **Storage → Files** that matches the tag is loaded into the R transformation, up to the number set in
**Maximum Loaded Files** (at most 100 when the field is empty).
- To load only the newest file with a tag, set **Maximum Loaded Files** to 1. To roll back, delete the new file or
re-upload an old one.
- To keep files apart in the transformation, give each one a different tag and add a file input per tag.
- If no file in **Storage → Files** has the tag, the input mapping loads nothing and doesn't fail; the script fails when it tries to read the missing file.
- Each file lands in `in/files/` under the name `<file ID>_<file name>`, for example `in/files/1234567_time_model.rda`.

The following sample script demonstrates the use of the pre-computed model. The `lm` variable is loaded from the file tagged `predictionModel`.

```r
data <- read.csv(file = "in/tables/cashier-data-predict.csv");

# Load the pre-computed model
load(list.files("in/files", pattern = "_time_model\\.rda$", full.names = TRUE)[1])

# Predict unknown values
predicted <- predict(lm, data, interval = "confidence")

# Write the results
df <- round(data.frame(data, predicted))
write.csv(df, file = "out/tables/data-predicted.csv", row.names = FALSE)
```

The result table will be stored according to the output mapping setting and will look like this:

| number_of_items  |  fit  |  lwr  |  upr  |
|------------------|-------|-------|-------|
|  40              |  3481 |  3168 |  3795 |
|  ...             |       |       |       |

This contains the predicted value and lower and upper bound of the confidence interval. The predicted value was 
obtained from the (very simple linear) model that was created outside Keboola in the first step. This technique with 
binary files can also be used for other purposes as they can contain virtually any R code or data.

## Running & Debugging Locally
When attempting to run the above [transformation locally](/transformations/r-plain/#development-tutorial),
make sure to

- put the R code in the working directory in a file, for example, `script.R`.
- download the table `in.c-r-transformations.cashier-data-predict` from the input mapping, and place it inside the `in/tables` 
subdirectory of the working directory into the `cashier-data-predict.csv` file.
- download the file with the `predictionModel` tag from **Storage → Files** and place it
inside the `in/files` subdirectory of the working directory, keeping a name that ends in `_time_model.rda`
(for example `in/files/1234567_time_model.rda`), so the script's `list.files` pattern finds it.
- store the result R `data.frame` inside the `out/tables` subdirectory in `data-predicted.csv`.
