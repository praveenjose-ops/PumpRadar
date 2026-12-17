package com.pumpradar.app;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import java.util.List;
import java.util.function.Consumer;
import org.json.JSONObject;

public class RowAdapter extends RecyclerView.Adapter<RowAdapter.Holder> {
    private final List<JSONObject> rows;
    private final Consumer<JSONObject> onClick;

    public RowAdapter(List<JSONObject> rows, Consumer<JSONObject> onClick) {
        this.rows = rows;
        this.onClick = onClick;
    }

    @NonNull
    @Override
    public Holder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_row, parent, false);
        return new Holder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull Holder holder, int position) {
        JSONObject row = rows.get(position);
        holder.title.setText(row.optString("title"));
        holder.detail.setText(row.optString("detail"));
        holder.itemView.setOnClickListener(view -> onClick.accept(row));
    }

    @Override
    public int getItemCount() {
        return rows.size();
    }

    static final class Holder extends RecyclerView.ViewHolder {
        final TextView title;
        final TextView detail;

        Holder(View view) {
            super(view);
            title = view.findViewById(R.id.item_title);
            detail = view.findViewById(R.id.item_detail);
        }
    }
}
