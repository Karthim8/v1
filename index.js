const express = require('express');
const app = express();

// Java code as a string
const javaCode = `import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.MalformedURLException;
import java.net.URL;
import java.net.SocketTimeoutException;

public class HttpSimulation {
    public static void main(String[] args) {
        String urlString = "https://www.bbc.com";
        HttpURLConnection connection = null;
        BufferedReader reader = null;
        try {
            URL url = new URL(urlString);
            connection = (HttpURLConnection) url.openConnection();
            connection.setRequestMethod("GET");
            connection.setConnectTimeout(5000);
            connection.setReadTimeout(5000);
            connection.connect();
            int responseCode = connection.getResponseCode();
            if (responseCode != HttpURLConnection.HTTP_OK) {
                System.out.println("Failed to fetch content. HTTP response code: " + responseCode);
                return;
            }
            reader = new BufferedReader(new InputStreamReader(connection.getInputStream()));
            StringBuilder content = new StringBuilder();
            String line;

            while ((line = reader.readLine()) != null) {
                content.append(line).append("\\n");
                if (content.length() >= 500) {
                    break;
                }
            }

            String result = content.toString();
            if (result.length() > 500) {
                result = result.substring(0, 500);
            }

            System.out.println("First 500 characters of the page content:\\n");
            System.out.println(result);

        } catch (MalformedURLException e) {
            System.out.println("Invalid URL format: " + e.getMessage());
        } catch (SocketTimeoutException e) {
            System.out.println("Connection timed out: " + e.getMessage());
        } catch (Exception e) {
            System.out.println("Error occurred: " + e.getMessage());
        } finally {
            try {
                if (reader != null) reader.close();
                if (connection != null) connection.disconnect();
            } catch (Exception e) {
                System.out.println("Error closing resources: " + e.getMessage());
            }
        }
    }
}`;

// Other JSON responses
const data = {
  2: { message: "This is JSON for /2", status: "success" },
  3: { message: "This is JSON for /3", status: "success" }
};

// Routes
app.get('/:id', (req, res) => {
  const id = req.params.id;

  if (id === '1') {
    // Send Java code as HTML preformatted text
    res.send(`<pre>${javaCode}</pre>`);
  } else if (data[id]) {
    res.json(data[id]);
  } else {
    res.status(404).json({ error: "Not found" });
  }
});

const PORT = process.env.PORT || 5000; // You can choose any port number

app.listen(PORT, () => {
  console.log(`Server is running locally on http://localhost:${PORT}`);
});
