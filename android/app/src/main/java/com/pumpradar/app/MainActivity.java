package com.pumpradar.app;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.FileProvider;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.google.android.material.bottomnavigation.BottomNavigationView;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONArray;
import org.json.JSONObject;

public class MainActivity extends AppCompatActivity {
    private JSONArray shelves = new JSONArray();
    private RecyclerView list;
    private ScrollHolder detail;
    private TextView heading;
    private boolean showingDetail;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        heading = findViewById(R.id.heading);
        list = findViewById(R.id.list);
        detail = new ScrollHolder(findViewById(R.id.detail), findViewById(R.id.detail_body));
        list.setLayoutManager(new LinearLayoutManager(this));
        try {
            InputStream input = getAssets().open("library.json");
            shelves = new JSONObject(new String(input.readAllBytes(), StandardCharsets.UTF_8)).getJSONArray("shelves");
            input.close();
        } catch (Exception error) {
            Toast.makeText(this, "The library could not be read.", Toast.LENGTH_LONG).show();
        }
        BottomNavigationView nav = findViewById(R.id.bottom_nav);
        nav.setOnItemSelectedListener(item -> {
            showingDetail = false;
            showShelf(shelfId(item.getItemId()));
            return true;
        });
        nav.setSelectedItemId(R.id.nav_presentations);
    }

    @Override
    public void onBackPressed() {
        if (showingDetail) {
            showingDetail = false;
            detail.scroll.setVisibility(View.GONE);
            list.setVisibility(View.VISIBLE);
            return;
        }
        super.onBackPressed();
    }

    private String shelfId(int itemId) {
        if (itemId == R.id.nav_specs) return "specifications";
        if (itemId == R.id.nav_families) return "families";
        if (itemId == R.id.nav_industries) return "industries";
        if (itemId == R.id.nav_market) return "market";
        return "presentations";
    }

    private void showShelf(String id) {
        detail.scroll.setVisibility(View.GONE);
        list.setVisibility(View.VISIBLE);
        JSONObject shelf = shelf(id);
        heading.setText(shelf == null ? "PumpRadar" : shelf.optString("title", "PumpRadar"));
        list.setAdapter(new RowAdapter(items(shelf), this::openItem));
    }

    private void openItem(JSONObject item) {
        JSONArray links = item.optJSONArray("links");
        JSONArray lines = item.optJSONArray("lines");
        boolean hasFile = item.has("file") && !item.optString("file").isEmpty();
        if ((links == null || links.length() == 0) && (lines == null || lines.length() == 0)) {
            if (hasFile) openFile(item.optString("file"), item.optString("mime"));
            return;
        }
        showingDetail = true;
        list.setVisibility(View.GONE);
        detail.scroll.setVisibility(View.VISIBLE);
        detail.body.removeAllViews();
        heading.setText(item.optString("title"));
        addText(item.optString("detail"), 16, false);
        if (lines != null) {
            for (int i = 0; i < lines.length(); i++) addText(lines.optString(i), 15, false);
        }
        if (links != null) {
            for (int i = 0; i < links.length(); i++) {
                JSONObject link = links.optJSONObject(i);
                if (link == null) continue;
                TextView row = addText(link.optString("title") + "\n" + link.optString("detail"), 15, true);
                row.setOnClickListener(view -> startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(link.optString("url")))));
            }
        }
        if (hasFile) {
            TextView open = addText(item.optString("mime", "").contains("pdf") ? "Open the specification PDF" : "Open the presentation", 16, true);
            open.setOnClickListener(view -> openFile(item.optString("file"), item.optString("mime")));
        }
    }

    private TextView addText(String text, int size, boolean action) {
        TextView view = new TextView(this);
        view.setText(text);
        view.setTextSize(size);
        view.setTextColor(action ? 0xFF0F766E : 0xFF0F172A);
        view.setPadding(32, 24, 32, 24);
        view.setBackgroundColor(0xFFFFFFFF);
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        params.bottomMargin = 16;
        view.setLayoutParams(params);
        detail.body.addView(view);
        return view;
    }

    private void openFile(String assetPath, String mime) {
        try {
            File out = new File(getCacheDir(), new File(assetPath).getName());
            try (InputStream input = getAssets().open(assetPath); FileOutputStream output = new FileOutputStream(out)) {
                input.transferTo(output);
            }
            Uri uri = FileProvider.getUriForFile(this, getPackageName() + ".files", out);
            Intent intent = new Intent(Intent.ACTION_VIEW);
            intent.setDataAndType(uri, mime);
            intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            startActivity(Intent.createChooser(intent, "Open"));
        } catch (Exception error) {
            Toast.makeText(this, "This phone has no app that can open the file.", Toast.LENGTH_LONG).show();
        }
    }

    private JSONObject shelf(String id) {
        for (int i = 0; i < shelves.length(); i++) {
            JSONObject shelf = shelves.optJSONObject(i);
            if (shelf != null && id.equals(shelf.optString("id"))) return shelf;
        }
        return null;
    }

    private List<JSONObject> items(JSONObject shelf) {
        List<JSONObject> rows = new ArrayList<>();
        if (shelf == null) return rows;
        JSONArray items = shelf.optJSONArray("items");
        if (items == null) return rows;
        for (int i = 0; i < items.length(); i++) {
            JSONObject item = items.optJSONObject(i);
            if (item != null) rows.add(item);
        }
        return rows;
    }

    private static final class ScrollHolder {
        final View scroll;
        final LinearLayout body;

        ScrollHolder(View scroll, LinearLayout body) {
            this.scroll = scroll;
            this.body = body;
        }
    }
}
