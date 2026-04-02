import { Component, signal } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeJa from '@angular/common/locales/ja';
import { registerI18n, setCurrentI18n } from '@infragistics/igniteui-angular/core';
import { IgxColumnComponent, IgxGridToolbarActionsComponent, 
  IgxGridToolbarComponent, IgxGridToolbarExporterComponent, IgxPdfExporterOptions, IgxExporterEvent  } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent} from '@infragistics/igniteui-angular/grids/grid';
import { IgxResourceStringsJA } from 'igniteui-angular-i18n';


interface Employee {
  id: number;
  name: string;
  department: string;
  position: string;
  salary: number;
  hireDate: Date;
}

@Component({
  selector: 'app-root',
  imports: [IgxGridComponent, 
    IgxGridToolbarComponent, 
    IgxGridToolbarActionsComponent, 
    IgxGridToolbarExporterComponent, 
    IgxColumnComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private fontBase64: string | null = null;

  constructor() {
    registerLocaleData(localeJa);
    registerI18n(IgxResourceStringsJA, 'ja');
    setCurrentI18n('ja');
    this.loadFont();
  }

  protected employees = signal<Employee[]>([
    { id: 1, name: '田中 太郎', department: 'エンジニアリング', position: 'シニア開発者', salary: 9500000, hireDate: new Date(2020, 0, 15) },
    { id: 2, name: '佐藤 花子', department: 'デザイン', position: 'UXデザイナー', salary: 8500000, hireDate: new Date(2019, 5, 1) },
    { id: 3, name: '鈴木 一郎', department: 'エンジニアリング', position: 'テックリード', salary: 11000000, hireDate: new Date(2018, 2, 10) },
    { id: 4, name: '高橋 美咲', department: 'マーケティング', position: 'マーケティングマネージャー', salary: 9000000, hireDate: new Date(2021, 8, 20) },
    { id: 5, name: '伊藤 健太', department: 'エンジニアリング', position: 'ジュニア開発者', salary: 6500000, hireDate: new Date(2023, 1, 5) },
    { id: 6, name: '渡辺 恵子', department: '人事', position: '人事スペシャリスト', salary: 7500000, hireDate: new Date(2022, 4, 12) },
  ]);

  protected onExportStarted(event: IgxExporterEvent) {
    const options = event.options;
    if (options instanceof IgxPdfExporterOptions && this.fontBase64) {
      options.customFont = {
        name: 'NotoSansJP',
        data: this.fontBase64,
      };
    }
  }

  private async loadFont() {
    const response = await fetch('/assets/fonts/NotoSansJP-Regular.ttf');
    const buffer = await response.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    this.fontBase64 = btoa(binary);
  }
}
